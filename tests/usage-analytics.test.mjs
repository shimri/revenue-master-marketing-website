import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createUsageAnalytics, sitePage, sourceOf } from '../helpers/usage-analytics.mjs';
import { createConsent } from '../helpers/cookie-consent.mjs';

/** A browser window with only what the tool touches. */
function fakeWindow(path = '/', { search = '', referrer = '' } = {}) {
  const listeners = new Map();
  const win = {
    location: { origin: 'https://get.revenuemaster.io', pathname: path, search },
    document: {
      referrer,
      addEventListener: (name, fn) => listeners.set(name, fn),
      removeEventListener: (name) => listeners.delete(name),
    },
  };
  return { win, listeners };
}
/** Stands in for posthog-js: runs before_send like the real one and keeps what would leave the browser. */
function fakePostHog(extra = {}) {
  const sent = [];
  const client = {
    init(key, config) { client.key = key; client.config = config; },
    capture(event, properties = {}) {
      const result = client.config.before_send({ event, properties: { ...extra, ...properties }, $set: { a: 1 }, $set_once: { b: 1 } });
      if (result) sent.push(result);
    },
  };
  return { client, sent };
}
const element = ({ tag = 'BUTTON', text = '', attributes = {} }) => {
  const el = { tagName: tag, textContent: text, getAttribute: (name) => attributes[name] ?? null };
  el.closest = () => el;
  return el;
};
async function start({ path = '/', search, referrer, extra, ...options } = {}) {
  const { win, listeners } = fakeWindow(path, { search, referrer });
  const { client, sent } = fakePostHog(extra);
  const usage = createUsageAnalytics({ key: 'phc_x', importClient: async () => client, getWindow: () => win, ...options });
  await usage.load();
  return { usage, win, client, sent, click: (target) => listeners.get('click')?.({ target }), listeners };
}

test('it is set up to store nothing in the browser and to use the EU server', async () => {
  const { client } = await start();
  assert.equal(client.config.cookieless_mode, 'always');
  assert.equal(client.config.person_profiles, 'never');
  assert.equal(client.config.api_host, 'https://eu.i.posthog.com');
  for (const off of ['autocapture', 'capture_pageview', 'capture_pageleave', 'capture_performance', 'capture_exceptions', 'capture_heatmaps', 'capture_dead_clicks']) {
    assert.equal(client.config[off], false, off);
  }
  for (const on of ['disable_session_recording', 'disable_surveys', 'disable_external_dependency_loading', 'advanced_disable_flags']) {
    assert.equal(client.config[on], true, on);
  }
});

test('the page that is open when the tool loads is counted, then each new page once', async () => {
  const { usage, win, sent } = await start({ path: '/product' });
  usage.trackPage();
  win.location.pathname = '/solutions';
  usage.trackPage();
  usage.trackPage();
  assert.deepEqual(sent.map((e) => [e.event, e.properties.$pathname]), [['$pageview', '/product'], ['$pageview', '/solutions']]);
});

test('nothing is counted before the tool is loaded or after it is stopped', async () => {
  const { win } = fakeWindow('/');
  const { client, sent } = fakePostHog();
  const usage = createUsageAnalytics({ key: 'phc_x', importClient: async () => client, getWindow: () => win });
  usage.trackPage();
  assert.deepEqual(sent, []);
  await usage.load();
  usage.stop();
  win.location.pathname = '/product';
  usage.trackPage();
  assert.equal(sent.length, 1);
});

test('stopping while the script is still on its way starts nothing', async () => {
  const { win, listeners } = fakeWindow('/');
  const { client, sent } = fakePostHog();
  const usage = createUsageAnalytics({ key: 'phc_x', importClient: async () => client, getWindow: () => win });
  const loading = usage.load();
  usage.stop();
  await loading;
  assert.deepEqual([sent.length, listeners.size, client.config], [0, 0, undefined]);
});

test('a script that cannot be fetched never breaks the page', async () => {
  const { win } = fakeWindow('/');
  const usage = createUsageAnalytics({ key: 'phc_x', importClient: async () => { throw new Error('blocked'); }, getWindow: () => win });
  await usage.load();
  usage.trackPage();
});

test('a click on a button or link is counted with its text, its kind and the page', async () => {
  const { sent, click } = await start({ path: '/product' });
  click(element({ text: '  Request\n a demo ' }));
  click(element({ tag: 'A', text: 'Read', attributes: { 'aria-label': 'Read the case study' } }));
  click(element({ tag: 'DIV', text: 'Pricing', attributes: { role: 'tab' } }));
  assert.deepEqual(sent.slice(1).map((e) => [e.event, e.properties.label, e.properties.kind, e.properties.$pathname]), [
    ['click', 'Request a demo', 'button', '/product'],
    ['click', 'Read the case study', 'link', '/product'],
    ['click', 'Pricing', 'tab', '/product'],
  ]);
});

test('a click anywhere else is not counted', async () => {
  const { sent, click } = await start();
  click({ closest: () => null });
  click({});
  assert.equal(sent.length, 1);
});

test('text the site cannot vouch for is left out, and the click still counts', async () => {
  const { sent, click } = await start({ labelOf: (text) => (text === 'Save' ? 'Save' : null) });
  click(element({ text: 'Dana Levi, room 12' }));
  assert.equal(sent[1].event, 'click');
  assert.equal('label' in sent[1].properties, false);
  assert.doesNotMatch(JSON.stringify(sent), /Dana/);
});

test('only listed details leave the browser: no query, title, referrer path or profile', async () => {
  const { sent } = await start({
    path: '/product',
    extra: {
      token: 'phc_x', distinct_id: '$posthog_cookieless', $cookieless_mode: true, $host: 'get.revenuemaster.io',
      $current_url: 'https://get.revenuemaster.io/product?email=a@b.c', title: 'Secret', $referrer: 'https://x.y/z?q=1',
      $browser: 'Firefox', something_new: 'x',
    },
  });
  const [event] = sent;
  assert.equal(event.properties.$current_url, 'https://get.revenuemaster.io/product');
  assert.equal(event.properties.$browser, 'Firefox');
  assert.equal(event.properties.$cookieless_mode, true);
  for (const gone of ['title', '$referrer', 'something_new']) assert.equal(gone in event.properties, false, gone);
  assert.equal('$set' in event || '$set_once' in event, false);
});

test('events the library adds by itself are dropped', async () => {
  const { client, sent } = await start();
  client.capture('$web_vitals');
  assert.equal(sent.length, 1);
});

test('a page that must not be measured sends neither views nor clicks', async () => {
  const { sent, click } = await start({ path: '/site/hotel', pageOf: (path) => (path.startsWith('/site/') ? null : path) });
  click(element({ text: 'Book' }));
  assert.deepEqual(sent, []);
});

test('site pages keep their public address, without a trailing slash or odd characters', () => {
  assert.equal(sitePage('/'), '/');
  assert.equal(sitePage('/product/'), '/product');
  assert.equal(sitePage('/pt/resources/blog/42yf2GbGgfrnnOrLAznF04'), '/pt/resources/blog/42yf2GbGgfrnnOrLAznF04');
  assert.equal(sitePage('/a@b.c/x'), '/:other/x');
});

test('it works as an optional tool: nothing runs before Accept', async () => {
  const { win } = fakeWindow('/');
  const { client, sent } = fakePostHog();
  const usage = createUsageAnalytics({ key: 'phc_x', importClient: async () => client, getWindow: () => win });
  const consent = createConsent({ tools: [usage] });
  consent.apply();
  await new Promise(setImmediate);
  assert.equal(sent.length, 0);
  consent.decide(true);
  await new Promise(setImmediate);
  assert.equal(sent.length, 1);
});

test('where a visit came from is one name from a short list', () => {
  const cases = [
    ['', '', 'direct'],
    ['?utm_source=linkedin', '', 'linkedin'],
    ['?utm_source=LinkedIn&utm_campaign=jan', 'https://www.google.com/', 'linkedin'],
    ['?utm_source=hotel-email', '', 'hotel-email'],
    ['?utm_source=dana@hotel.com', '', 'other'],
    ['?utm_source=', 'https://www.linkedin.com/feed/', 'linkedin'],
    ['', 'https://lnkd.in/abc', 'linkedin'],
    ['', 'android-app://com.linkedin.android/', 'linkedin'],
    ['', 'https://www.google.co.il/', 'search'],
    ['', 'https://www.bing.com/search?q=x', 'search'],
    ['', 'https://duckduckgo.com/', 'search'],
    ['', 'android-app://com.google.android.googlequicksearchbox/', 'search'],
    ['', 'https://mail.google.com/', 'other'],
    ['', 'https://notlinkedin.com/', 'other'],
    ['', 'https://linkedin.com.evil.example/', 'other'],
    ['', 'https://www.reddit.com/r/askhotels/', 'reddit'],
    ['', 'https://get.revenuemaster.io/product', 'website'],
    ['?utm_source=direct', 'https://get.revenuemaster.io/', 'direct'],
    ['', 'not an address', 'other'],
  ];
  for (const [search, referrer, source] of cases) assert.equal(sourceOf({ search, referrer }), source, `${search} ${referrer}`);
});

test('every event of the visit says where it came from, and the address it came from stays here', async () => {
  const { usage, win, sent, click } = await start({ search: '?utm_source=linkedin&x=secret', referrer: 'https://www.linkedin.com/in/dana-levi' });
  win.location.search = '';
  win.location.pathname = '/product';
  usage.trackPage();
  click(element({ text: 'Read' }));
  assert.deepEqual(sent.map((e) => e.properties.source), ['linkedin', 'linkedin', 'linkedin']);
  assert.doesNotMatch(JSON.stringify(sent), /secret|dana|utm_source/);
});

test('the source is the first address of the visit, also when the visitor accepts on a later page', async () => {
  const { win } = fakeWindow('/', { search: '?utm_source=linkedin' });
  const { client, sent } = fakePostHog();
  const usage = createUsageAnalytics({ key: 'phc_x', importClient: async () => client, getWindow: () => win });
  Object.assign(win.location, { pathname: '/product', search: '' });
  await usage.load();
  assert.equal(sent[0].properties.source, 'linkedin');
});

test('it can be made where there is no browser window, as when a page is built on the server', () => {
  assert.doesNotThrow(() => createUsageAnalytics({ key: 'phc_x', importClient: async () => ({}) }));
});

test('a link to the app takes the source along, and no other link changes', async () => {
  const { click } = await start({ search: '?utm_source=hotel-email' });
  const link = (href) => Object.assign(element({ tag: 'A', text: 'Go' }), { href });
  const cases = [
    ['https://revenuemaster.io/auth/sign-up?demo=1#a', 'https://revenuemaster.io/auth/sign-up?demo=1&utm_source=hotel-email#a'],
    ['https://revenuemaster.io', 'https://revenuemaster.io/?utm_source=hotel-email'],
    ['https://get.revenuemaster.io/product', 'https://get.revenuemaster.io/product'],
    ['https://www.linkedin.com/company/x', 'https://www.linkedin.com/company/x'],
    ['mailto:info@revenuemaster.io', 'mailto:info@revenuemaster.io'],
    ['', ''],
  ];
  for (const [from, to] of cases) {
    const a = link(from);
    click(a);
    assert.equal(a.href, to);
  }
});

test('a demo request that was sent is counted, without anything from the form', async () => {
  const { usage, sent } = await start({ path: '/resources/schedule-demo' });
  usage.trackStep('demo_requested');
  usage.trackStep('anything_else');
  assert.deepEqual(sent.slice(1), [{ event: 'demo_requested', properties: {
    source: 'direct', $pathname: '/resources/schedule-demo', $current_url: 'https://get.revenuemaster.io/resources/schedule-demo',
  } }]);
});

test('the demo form reports a request only after our server took it', () => {
  const page = readFileSync(new URL('../pages/resources/schedule-demo.vue', import.meta.url), 'utf8');
  assert.match(page, /await \$fetch\('\/api\/demo-requests'[^\n]+\n\s+saved\.value = true;\n\s+reportStep\('demo_requested'\);/);
});

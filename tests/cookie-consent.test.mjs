import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createConsent, CONSENT_KEY, CONSENT_MAX_AGE_MS } from '../helpers/cookie-consent.mjs';
import { optionalTools, toolsFor, POSTHOG_PROJECT_KEY } from '../helpers/optional-tools.mjs';
import { legalPages } from '../helpers/legal-pages.mjs';

const memory = () => {
  const map = new Map();
  return { getItem: k => map.get(k) ?? null, setItem: (k, v) => map.set(k, v), removeItem: k => map.delete(k) };
};
const tool = (id, log) => ({ id, load: () => log.push(`load ${id}`), stop: () => log.push(`stop ${id}`) });

test('with no optional tools the notice only informs, and stays closed once read', () => {
  const storage = memory();
  const consent = createConsent({ tools: [], storage });
  assert.equal(consent.asksForChoice, false);
  assert.equal(consent.needsNotice(), true);
  consent.acknowledge();
  assert.equal(createConsent({ tools: [], storage }).needsNotice(), false);
});

test('an optional tool never loads before the visitor accepts', () => {
  const log = [];
  const consent = createConsent({ tools: [tool('stats', log)], storage: memory() });
  consent.apply();
  assert.equal(consent.asksForChoice, true);
  assert.equal(consent.choice(), null);
  assert.deepEqual(log, []);
  consent.decide(true);
  consent.apply();
  assert.deepEqual(log, ['load stats']);
});

test('declining is remembered, loads nothing and does not ask again', () => {
  const log = [];
  const storage = memory();
  createConsent({ tools: [tool('stats', log)], storage }).decide(false);
  const later = createConsent({ tools: [tool('stats', log)], storage });
  later.apply();
  assert.equal(later.needsNotice(), false);
  assert.equal(later.choice(), false);
  assert.deepEqual(log, []);
});

test('changing the choice to no stops a running tool and says a reload is needed', () => {
  const log = [];
  const consent = createConsent({ tools: [tool('stats', log)], storage: memory() });
  assert.equal(consent.decide(true).reload, false);
  assert.equal(consent.decide(false).reload, true);
  assert.deepEqual(log, ['load stats', 'stop stats']);
});

test('having read the notice is not consent to a tool added later', () => {
  const log = [];
  const storage = memory();
  createConsent({ tools: [], storage }).acknowledge();
  const later = createConsent({ tools: [tool('stats', log)], storage });
  later.apply();
  assert.equal(later.needsNotice(), true);
  assert.deepEqual(log, []);
});

test('yes to one tool is not yes to another one', () => {
  const log = [];
  const storage = memory();
  createConsent({ tools: [tool('stats', [])], storage }).decide(true);
  const later = createConsent({ tools: [tool('stats', log), tool('ads', log)], storage });
  later.apply();
  assert.equal(later.needsNotice(), true);
  assert.deepEqual(log, []);
});

test('the choice is asked again after its time has passed', () => {
  const storage = memory();
  let time = 1_000;
  const make = () => createConsent({ tools: [tool('stats', [])], storage, now: () => time });
  make().decide(true);
  time += CONSENT_MAX_AGE_MS - 1;
  assert.equal(make().needsNotice(), false);
  time += 2;
  assert.equal(make().needsNotice(), true);
  assert.equal(make().choice(), null);
});

test('broken or blocked storage counts as no consent, and the choice holds for the visit', () => {
  const log = [];
  const storage = memory();
  storage.setItem(CONSENT_KEY, '{oops');
  assert.equal(createConsent({ tools: [tool('stats', log)], storage }).choice(), null);
  const blocked = { getItem() { throw new Error('blocked'); }, setItem() { throw new Error('blocked'); } };
  const consent = createConsent({ tools: [tool('stats', log)], storage: blocked });
  assert.equal(consent.needsNotice(), true);
  consent.decide(false);
  assert.equal(consent.needsNotice(), false);
  assert.deepEqual(log, []);
});

test('without a PostHog project key there is no optional tool, so the notice only informs', () => {
  assert.deepEqual(toolsFor(''), []);
  assert.deepEqual(optionalTools.map((tool) => tool.id), POSTHOG_PROJECT_KEY ? ['posthog'] : []);
});

test('the key in this public file is a public project key, never a personal one', () => {
  assert.match(POSTHOG_PROJECT_KEY, /^(phc_\w+)?$/);
});

test('with a key, PostHog is the one optional tool and waits for a yes', () => {
  const tools = toolsFor('phc_x');
  assert.deepEqual(tools.map((tool) => tool.id), ['posthog']);
  const consent = createConsent({ tools });
  assert.equal(consent.asksForChoice, true);
  assert.equal(consent.choice(), null);
});

test('the policies name the analytics tool and say it loads only after a yes', () => {
  const policy = legalPages.pimLHCTRWtVzY4pSIhfAP.html;
  assert.match(policy, /does not set analytics, advertising or tracking cookies/);
  assert.match(policy, /Usage analytics, only if you accept/);
  assert.match(policy, /PostHog/);
  assert.match(policy, /does not load unless you accept/);
  assert.match(policy, /Cookie settings/);
  assert.doesNotMatch(policy, /Google Fonts/);
  assert.match(legalPages['42yf2GbGgfrnnOrLAznF04'].html, /PostHog/);
});

test('fonts are served by the site, not by Google', () => {
  const config = readFileSync(new URL('../nuxt.config.ts', import.meta.url), 'utf8');
  assert.doesNotMatch(config, /fonts\.g(oogleapis|static)\.com/);
  assert.match(config, /@fontsource-variable\/montserrat/);
});

test('decline and accept get the same button, and settings can be reopened from the footer', () => {
  const notice = readFileSync(new URL('../components/CookieNotice.vue', import.meta.url), 'utf8');
  const classes = [...notice.matchAll(/<button[^>]*:class="choiceButton"[^>]*data-choice="(\w+)"/g)].map(m => m[1]);
  assert.deepEqual(classes, ['decline', 'accept']);
  assert.match(readFileSync(new URL('../components/AppFooter.vue', import.meta.url), 'utf8'), /cookieNotice\.settings/);
});

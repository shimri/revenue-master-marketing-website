import { test } from 'node:test';
import assert from 'node:assert/strict';
import { handleDemoRequest, parseDemoFields } from '../handler.mjs';
import { sendDemoEmail } from '../demo-email.mjs';

const fields = { name: ' Hotel team ', email: 'manager@example.invalid', hotel: 'Sample hotel', message: '<b>Plain text</b>', consent: true };
function request(overrides = {}) {
  return { method: 'POST', ip: '192.0.2.1', body: fields, rawBody: Buffer.from(JSON.stringify(fields)), get: () => 'https://get.revenuemaster.io', is: type => type === 'application/json', ...overrides };
}
function response() {
  return { code: 200, headers: {}, set(key, value) { this.headers[key] = value; return this; }, status(code) { this.code = code; return this; }, json(body) { this.body = body; return this; } };
}
test('validation rejects missing consent, bad fields, injection and the spam trap', () => {
  assert.equal(parseDemoFields(fields).name, 'Hotel team');
  for (const body of [null, {}, { ...fields, consent: false }, { ...fields, name: ' ' }, { ...fields, email: 'bad' }, { ...fields, hotel: 'Hotel\r\nInjected' }, { ...fields, message: 'x'.repeat(1001) }, { ...fields, website: 'spam' }]) assert.equal(parseDemoFields(body), null);
});
test('method, origin, size and validation failures never send or consume the mail quota', async () => {
  const dependencies = { send: () => assert.fail('Unexpected send'), limit: () => assert.fail('Unexpected quota use') };
  for (const [overrides, code] of [[{ method: 'GET' }, 405], [{ get: () => 'https://evil.example' }, 403], [{ get: () => undefined }, 403], [{ is: () => false }, 415], [{ rawBody: Buffer.alloc(4097) }, 413], [{ body: { ...fields, consent: false } }, 400]]) {
    const res = response(); await handleDemoRequest(request(overrides), res, dependencies);
    assert.equal(res.code, code); assert.equal(res.headers['Cache-Control'], 'no-store');
  }
});
test('quota exhaustion and provider failure produce errors, not success', async () => {
  const limited = response();
  await handleDemoRequest(request(), limited, { limit: async () => false, send: () => assert.fail('Unexpected send') });
  assert.equal(limited.code, 429); assert.equal(limited.headers['Retry-After'], '900');
  for (const deps of [{ limit: async () => true, send: async () => { throw new Error('Provider failure'); } }, { limit: async () => { throw new Error('Store failure'); }, send: () => assert.fail('Unexpected send') }]) {
    const res = response(); await handleDemoRequest(request(), res, deps); assert.equal(res.code, 503); assert.equal(res.body.status, undefined);
  }
});
test('valid requests send only to info, with the visitor as reply recipient', async () => {
  let payload;
  const res = response();
  await handleDemoRequest(request({body: {...fields, to: 'attacker@example.invalid'}}), res, {
    limit: async ip => { assert.equal(ip, '192.0.2.1'); return true; },
    send: fields => sendDemoEmail(fields, { resendApiKey: 'fake', resendFromEmail: 'sender@example.invalid' }, async (url, options) => {
      assert.equal(url, 'https://api.resend.com/emails'); payload = JSON.parse(options.body);
      return { ok: true, json: async () => ({ id: 'test-provider-id' }) };
    }),
  });
  assert.equal(res.code, 200); assert.equal(res.body.status, 'sent');
  assert.deepEqual(payload.to, ['info@revenuemaster.io']); assert.equal(payload.reply_to, fields.email);
  assert.ok(payload.text.includes('<b>Plain text</b>')); assert.equal(payload.html, undefined);
});

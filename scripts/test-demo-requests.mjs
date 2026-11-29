import assert from 'node:assert/strict';
import { sendDemoEmail } from '../functions/demo-email.mjs';

// Provider tests use a fake sender; endpoint checks submit invalid requests only.
const url = 'http://127.0.0.1:4173/api/demo-requests';
const fields = { name: 'Local review test', email: 'website-test@example.invalid', hotel: 'Sample hotel', message: 'Synthetic local form check', consent: true };
const submit = (body, origin = 'http://127.0.0.1:4173') => fetch(url, {
  method: 'POST', headers: { 'content-type': 'application/json', origin }, body: typeof body === 'string' ? body : JSON.stringify(body),
});
for (const body of ['{', null, { ...fields, email: 'invalid' }, { ...fields, consent: false }, { ...fields, hotel: ' ' }, { ...fields, hotel: 'Hotel\r\nInjected subject' }, { ...fields, name: 'x'.repeat(121) }, { ...fields, message: 'x'.repeat(1001) }]) {
  assert.equal((await submit(body)).status, 400);
}
assert.equal((await submit(fields, 'https://example.invalid')).status, 403);
assert.equal((await submit('x'.repeat(4097))).status, 413);
const config = { resendApiKey: 'fake-key', resendFromEmail: 'sender@example.invalid' };
let payload;
assert.equal(await sendDemoEmail({ ...fields, to: 'wrong@example.invalid' }, config, async (url, options) => {
  assert.equal(url, 'https://api.resend.com/emails');
  assert.equal(options.method, 'POST');
  payload = JSON.parse(options.body);
  return { ok: true, json: async () => ({ id: 'provider-test-id' }) };
}), 'provider-test-id');
assert.deepEqual(payload.to, ['info@revenuemaster.io']);
assert.equal(payload.reply_to, fields.email);
assert.ok(payload.text.includes(fields.name) && payload.text.includes(fields.hotel));
assert.equal(payload.html, undefined);
for (const sender of [async () => ({ ok: false }), async () => ({ ok: true, json: async () => ({}) }), async () => { throw new Error('Timeout'); }]) {
  await assert.rejects(sendDemoEmail(fields, config, sender));
}
let called = false;
await assert.rejects(sendDemoEmail(fields, {}, async () => { called = true; }));
assert.equal(called, false);
console.log('PASS: delivery goes only to info; reply goes to the visitor; provider failures reject; invalid, oversized and cross-origin requests are blocked. No real email sent by these tests.');

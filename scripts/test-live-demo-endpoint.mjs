import assert from 'node:assert/strict';

// Invalid submissions only: this check never sends a real email.
const url = 'https://get.revenuemaster.io/api/demo-requests';
const fields = { name: 'Endpoint check', email: 'test@example.invalid', hotel: 'Test hotel', message: '', consent: false };
async function submit(body, origin = 'https://get.revenuemaster.io') {
  return fetch(url, { method: 'POST', headers: { 'content-type': 'application/json', origin }, body: typeof body === 'string' ? body : JSON.stringify(body), signal: AbortSignal.timeout(30000) });
}
assert.equal((await fetch(url, {signal:AbortSignal.timeout(30000)})).status, 405);
assert.equal((await submit(fields)).status, 400);
assert.equal((await submit({...fields, consent:true, website:'spam'})).status, 400);
assert.equal((await submit(fields,'https://example.invalid')).status, 403);
assert.equal((await submit({ message: 'x'.repeat(4097) })).status, 413);
console.log('PASS: public mail endpoint rejects wrong methods, invalid fields, the spam trap, other origins and oversized requests. No real email sent.');

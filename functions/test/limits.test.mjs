import { test } from 'node:test';
import assert from 'node:assert/strict';
import { consumeDemoQuota } from '../limits.mjs';

test('per-visitor and global limits persist together, reset after expiry and never partially consume quota', async () => {
  const store = new Map();
  const db = { collection: () => ({ doc: key => key }), runTransaction: fn => fn({ getAll: async (...keys) => keys.map(key => ({ data: () => store.get(key) })), set: (key, value) => store.set(key, value) }) };
  for (let i = 0; i < 5; i++) assert.equal(await consumeDemoQuota(db, 'visitor', 1000), true);
  assert.equal(await consumeDemoQuota(db, 'visitor', 1000), false);
  assert.equal(store.get('global').count, 5);
  assert.equal(await consumeDemoQuota(db, 'visitor', 1000 + 15 * 60 * 1000), true);
  assert.equal(store.get('visitor').count, 1);
  for (let i = 6; i < 40; i++) assert.equal(await consumeDemoQuota(db, `visitor-${i}`, 1000 + 15 * 60 * 1000), true);
  assert.equal(await consumeDemoQuota(db, 'new-visitor', 1000 + 15 * 60 * 1000), false);
  assert.equal(store.has('new-visitor'), false);
  assert.equal(await consumeDemoQuota(db, 'new-visitor', 1000 + 60 * 60 * 1000), true);
  assert.equal(store.get('global').count, 1);
});

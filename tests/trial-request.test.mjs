import test from 'node:test';
import assert from 'node:assert/strict';
import { requestMessage, trialMessageLimit } from '../helpers/trial-request.mjs';

test('trial payload retains intent even with an empty visitor message', () => {
  assert.equal(requestMessage('', true), '3-month free trial request (MiniHotel/Mews; subject to compatibility check).');
});
test('trial payload includes visitor details and fits the existing server limit', () => {
  const result = requestMessage('We use Mews.', true);
  assert.equal(result, '3-month free trial request (MiniHotel/Mews; subject to compatibility check).\n\nWe use Mews.');
  assert.equal(requestMessage('x'.repeat(trialMessageLimit), true).length, 1000);
});
test('ordinary demo requests retain the existing message without a trial marker', () => {
  assert.equal(requestMessage('A demo for our hotel.', false), 'A demo for our hotel.');
});

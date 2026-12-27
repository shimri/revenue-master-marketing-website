import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { legalPages } from '../helpers/legal-pages.mjs';
import { requestMessage } from '../helpers/trial-request.mjs';

const locale = JSON.parse(readFileSync(new URL('../locales/en.json', import.meta.url), 'utf8'));
const threeMonths = /(three|3)[- ]months?/i;

test('every place that states the free trial length says 30 days', () => {
  for (const key of ['cta', 'eligibility', 'description', 'savedDescription']) {
    assert.match(locale.trial[key], /30[- ]day/, key);
  }
  assert.match(requestMessage('', true), /^30-day free trial request/);
  const terms = legalPages['4oKFIWXhxKZIAc8GR2EgR'].html;
  assert.match(terms, /free trial, currently 30 days,/);
});

test('no trial text still promises three months', () => {
  const trialTexts = JSON.stringify(locale).match(/"[^"]*free[^"]*"/gi);
  for (const text of trialTexts) assert.doesNotMatch(text, threeMonths);
  assert.doesNotMatch(legalPages['4oKFIWXhxKZIAc8GR2EgR'].html, threeMonths);
});

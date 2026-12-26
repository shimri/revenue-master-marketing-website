import test from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { demoHotelUrl } from '../helpers/demo-hotel.mjs';

const read = (path) => readFile(new URL(`../${path}`, import.meta.url), 'utf8');

test('the demo hotel button leads to the app sign-up, with or without a trailing slash', () => {
  assert.equal(demoHotelUrl('https://app.example'), 'https://app.example/auth/sign-up');
  assert.equal(demoHotelUrl('https://app.example/'), 'https://app.example/auth/sign-up');
});
test('the home page and the phone menu offer the demo hotel', async () => {
  for (const path of ['pages/index.vue', 'components/MobileMenu.vue']) assert.match(await read(path), /<DemoHotelButton/);
});
test('the copy says that an account comes first and that the data is a sample', async () => {
  const { demoHotel } = JSON.parse(await read('locales/en.json'));
  assert.match(demoHotel.note, /account/);
  assert.match(demoHotel.note, /sample/i);
});

import { readFileSync } from 'node:fs';
import assert from 'node:assert/strict';
import test from 'node:test';

test('MiniHotel partner page is generated, uses the existing demo form, and uses a local illustration', () => {
  const root = new URL('../', import.meta.url);
  const read = file => readFileSync(new URL(file, root), 'utf8');
  const page = read('pages/integrations/minihotel.vue');
  assert.match(read('nuxt.config.ts'), /['"]\/integrations\/minihotel['"]/);
  assert.match(page, /name: 'resources-schedule-demo'/);
  assert.match(page, /<h1\b[^>]*>Revenue management for MiniHotel, with you in control<\/h1>/);
  assert.match(page, /See booking pickup/);
  assert.match(page, /Review price recommendations/);
  assert.match(page, /Decide what to approve/);
  assert.match(page, /src="\/img\/dash\.jpg"/);
  assert.ok(readFileSync(new URL('public/img/dash.jpg', root)).length > 0);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { normalizeTags, newestPosts } from '../helpers/blog-posts.mjs';

test('categories split comma-separated values and deduplicate array tags', () => {
  assert.deepEqual(normalizeTags(' Pricing, Revenue, Pricing , '), ['Pricing', 'Revenue']);
  assert.deepEqual(normalizeTags(['Revenue, AI', 'AI', null]), ['Revenue', 'AI']);
  assert.deepEqual(normalizeTags(null), []);
});
test('recent posts use publication dates, with missing or invalid dates last', () => {
  const posts = [
    { id: 'old', postDate: '2024-10-01' },
    { id: 'invalid', postDate: 'unknown' },
    { id: 'new', postDate: '2025-07-01' },
    { id: 'missing' },
  ];
  assert.deepEqual(newestPosts(posts).map(post => post.id), ['new', 'old', 'invalid', 'missing']);
  assert.equal(posts[0].id, 'old');
});

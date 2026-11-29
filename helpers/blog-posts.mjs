export function normalizeTags(value) {
  return [...new Set((Array.isArray(value) ? value : [value])
    .filter(tag => typeof tag === 'string')
    .flatMap(tag => tag.split(','))
    .map(tag => tag.trim()).filter(Boolean))];
}

export function newestPosts(posts) {
  return [...posts].sort((a, b) => (Date.parse(b.postDate) || 0) - (Date.parse(a.postDate) || 0));
}

/** Allowed portfolio categories (Technology … Marketing) — must match frontend filters. */

const ALLOWED_PROJECT_CATEGORIES = ['Technology', 'Design', 'Business', 'Development', 'Marketing'];

function normalizeCategory(raw) {
  const t = String(raw || '').trim();
  if (!t) return 'Design';
  const found = ALLOWED_PROJECT_CATEGORIES.find((c) => c.toLowerCase() === t.toLowerCase());
  return found || 'Design';
}

module.exports = {
  ALLOWED_PROJECT_CATEGORIES,
  normalizeCategory
};

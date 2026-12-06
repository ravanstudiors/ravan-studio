// Finds every image under public/assets/ that no source file references, and
// moves it out of public/ entirely (so it stops being servable) into a
// sibling backup folder — reversible, not a hard delete, since this repo
// has no git history to recover from a mistake.
//
// Detection is a plain string search: does any .ts/.tsx/.js/.jsx/.css file
// contain this file's path (with or without a leading slash)? A prior check
// confirmed nothing in this codebase builds an asset path with a template
// literal + variable, so a literal substring search is not going to miss a
// dynamically-constructed reference.
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const ASSETS_DIR = path.join(ROOT, 'public', 'assets');
const BACKUP_DIR = path.join(ROOT, '_unused-assets-backup');
// public/assets/css is included deliberately: main.css's background-image
// url() rules are a real reference source, easy to miss since it lives
// under public/ alongside the assets themselves rather than in app/ or
// components/ like everything else that can reference an asset.
const SOURCE_DIRS = ['app', 'components', 'lib', 'hooks', 'util', 'public/assets/css'].map((d) => path.join(ROOT, d));
const SOURCE_EXT = new Set(['.ts', '.tsx', '.js', '.jsx', '.mjs', '.css']);
const IMAGE_EXT = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.gif', '.svg']);

function walk(dir, out) {
  let entries;
  try {
    entries = fs.readdirSync(dir, { withFileTypes: true });
  } catch (_error) {
    return;
  }
  for (const entry of entries) {
    if (entry.name === 'node_modules' || entry.name === '.next') continue;
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) walk(full, out);
    else out.push(full);
  }
}

function main() {
  const dryRun = process.argv.includes('--dry-run');

  const assetFiles = [];
  walk(ASSETS_DIR, assetFiles);
  const images = assetFiles.filter((f) => IMAGE_EXT.has(path.extname(f).toLowerCase()));

  const sourceFiles = [];
  SOURCE_DIRS.forEach((d) => walk(d, sourceFiles));
  const relevantSource = sourceFiles.filter((f) => SOURCE_EXT.has(path.extname(f).toLowerCase()));

  // One big haystack — this codebase is small enough (a few MB of source)
  // that this is simpler and plenty fast, versus per-file indexing.
  const haystack = relevantSource
    .map((f) => { try { return fs.readFileSync(f, 'utf8'); } catch (_e) { return ''; } })
    .join('\n');

  const unused = [];
  for (const file of images) {
    const relFromPublic = path.relative(path.join(ROOT, 'public'), file).split(path.sep).join('/');
    // CSS background-image url() is written relative to main.css's own
    // location (public/assets/css/), e.g. url(../imgs/pages/img-84.webp) —
    // not "assets/imgs/...". A plain public-relative search misses that
    // entirely, so also check the path as CSS would spell it.
    const relFromCss = relFromPublic.replace(/^assets\//, '../');
    const used = haystack.includes(relFromPublic) || haystack.includes('/' + relFromPublic) || haystack.includes(relFromCss);
    if (!used) unused.push({ file, relFromPublic });
  }

  console.log(`${images.length} image files under public/assets/, ${unused.length} not referenced by any source file.`);
  unused.forEach((u) => console.log('  -', u.relFromPublic));

  if (dryRun || unused.length === 0) {
    if (dryRun) console.log('\n(dry run — nothing moved)');
    return;
  }

  for (const u of unused) {
    const dest = path.join(BACKUP_DIR, u.relFromPublic);
    fs.mkdirSync(path.dirname(dest), { recursive: true });
    fs.renameSync(u.file, dest);
  }
  console.log(`\nMoved ${unused.length} file(s) to ${BACKUP_DIR}`);
}

main();

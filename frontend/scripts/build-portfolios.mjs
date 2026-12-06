/**
 * Builds the team members' personal portfolios and places them in public/<slug>/ so that
 * ravan.studio/<slug> serves them (see the rewrites in next.config.mjs).
 *
 *   npm run build:portfolios                      # all
 *   npm run build:portfolios -- freshta-nazari    # only some (by slug)
 *
 * Each portfolio lives in its own repo, a sibling folder of this one (override with PORTFOLIOS_DIR).
 * The portfolio repos stay standalone-correct: the sub-path is applied here, at build time.
 */
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const portfoliosDir = path.resolve(process.env.PORTFOLIOS_DIR || path.join(root, ".."));

const PORTFOLIOS = [
  // Next.js, built as a static export (BASE_PATH + EXPORT_STATIC are read by its next.config.ts)
  { slug: "freshta-nazari", repo: "portfolio-freshta", type: "next-export" },
  // Same, plus: the contact form posts to this site's /api/zabih-contact (see app/api/zabih-contact/route.ts)
  {
    slug: "zabih-bakhtiari",
    repo: "portfolio-zabih",
    type: "next-export",
    env: { NEXT_PUBLIC_CONTACT_ENDPOINT: "/api/zabih-contact", NEXT_PUBLIC_SITE_URL: "https://ravan.studio/zabih-bakhtiari" },
  },
  // Vite + React (BASE_PATH is read by its vite.config.ts)
  { slug: "tamana-samim", repo: "portfolio-tamana", type: "vite" },
  // Plain HTML/CSS/JS: copied as is, root index.html gets root-absolute asset URLs
  { slug: "setara-bakhtiari", repo: "portfolio-setara", type: "static" },
];

const only = process.argv.slice(2);
const run = (cmd, cwd, env = {}) => {
  console.log(`  $ ${cmd}`);
  const r = spawnSync(cmd, { cwd, shell: true, stdio: "inherit", env: { ...process.env, ...env } });
  if (r.status !== 0) throw new Error(`Command failed: ${cmd}`);
};
const needInstall = (dir) => !fs.existsSync(path.join(dir, "node_modules"));
const copyInto = (from, to, filter) => {
  fs.rmSync(to, { recursive: true, force: true });
  fs.cpSync(from, to, { recursive: true, filter });
};

for (const p of PORTFOLIOS) {
  if (only.length && !only.includes(p.slug)) continue;
  const dir = path.join(portfoliosDir, p.repo);
  const target = path.join(root, "public", p.slug);
  console.log(`\n== ${p.slug}  (${p.type})  from ${dir}`);
  if (!fs.existsSync(dir)) {
    console.warn(`  ! ${dir} not found, skipped`);
    continue;
  }
  const base = `/${p.slug}`;

  if (p.type === "next-export") {
    if (needInstall(dir)) run("npm install", dir);
    run("npm run build", dir, { BASE_PATH: base, EXPORT_STATIC: "1", ...(p.env || {}) });
    copyInto(path.join(dir, "out"), target);
    // Next prefixes file-based metadata (og image) with the base path and so does metadataBase: undo the doubling.
    const fixDoubled = (d) => {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const f = path.join(d, e.name);
        if (e.isDirectory()) fixDoubled(f);
        else if (/\.(html|txt)$/.test(e.name)) {
          const t = fs.readFileSync(f, "utf8");
          const u = t.split(`${base}${base}/`).join(`${base}/`);
          if (u !== t) fs.writeFileSync(f, u);
        }
      }
    };
    fixDoubled(target);
    // Remember the exported pages so the sitemap can list them (lib/portfolioPages.json).
    const found = [];
    const walk = (d) => {
      for (const e of fs.readdirSync(d, { withFileTypes: true })) {
        const f = path.join(d, e.name);
        if (e.isDirectory()) walk(f);
        else if (e.name.endsWith(".html") && !["index.html", "404.html", "_not-found.html"].includes(e.name))
          found.push("/" + path.relative(target, f).slice(0, -5).split(path.sep).join("/"));
      }
    };
    walk(target);
    const listPath = path.join(root, "lib", "portfolioPages.json");
    const list = fs.existsSync(listPath) ? JSON.parse(fs.readFileSync(listPath, "utf8")) : {};
    list[p.slug] = found.sort();
    fs.writeFileSync(listPath, JSON.stringify(list, null, 2) + "\n");
  } else if (p.type === "vite") {
    if (needInstall(dir)) run("npm install --legacy-peer-deps", dir);
    run("npm run build", dir, { BASE_PATH: base });
    copyInto(path.join(dir, "dist"), target);
  } else if (p.type === "static") {
    const skip = new Set([".git", ".gitignore", "README.md", "node_modules"]);
    copyInto(dir, target, (src) => !skip.has(path.basename(src)));
    // Served at /<slug> (no trailing slash), so relative URLs in the root page must become absolute.
    const indexPath = path.join(target, "index.html");
    let html = fs.readFileSync(indexPath, "utf8");
    html = html.replace(/((?:href|src|poster)=")((?:assets|css|js|work|gallery)\/)/g, `$1${base}/$2`);
    fs.writeFileSync(indexPath, html);
  }
  console.log(`  -> public/${p.slug}`);
}
console.log("\nDone. Commit public/ and push to deploy.");

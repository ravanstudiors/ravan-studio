# Ravan Studio website

Next.js app (`orisa-nextjs`). Talks to the Express API at https://api.ravan.studio (separate repo, not included here).

## Deploy (Hostinger Node.js web app, from GitHub)
- Framework: Next.js · Build: `npm run build` · Start: `npm start` · Branch: `main`
- Env vars (set in hPanel, never commit): see `.env.production.example`

## Known gaps to fix before relying on this repo
These files are referenced in code but were not in the downloaded source:
`public/assets/imgs/video/video-1.mp4`, `live-bg.mov`, `homepage/mailDark-2.png`, `mailLight.png`,
`pages/img-4.jpeg`, `pages/product/img-shop-4..9.webp`, `pages/resources/resources-2.png`.
Typos `.webo` (should be `.webp`): `servicespage/detailServices/img-167`, `servicespage/img-21-2`.

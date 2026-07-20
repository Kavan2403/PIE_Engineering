# PIE Engineering & Services

Premium, cinematic company profile website for PIE Engineering & Services.
The site presents the company’s industrial manpower, fabrication, design
engineering, and machine-rental capabilities through responsive motion and
video-led storytelling.

## Local development

Requirements: Node.js 22.13 or newer.

```bash
npm install
npm run dev
```

The standard build targets the existing Vinext/Cloudflare runtime:

```bash
npm run build
```

## GitHub Pages

Pushes to `main` automatically build and publish a static export through
`.github/workflows/deploy-pages.yml`.

Live URL: <https://piegroup.in/>

To produce the same GitHub Pages build locally:

```bash
GITHUB_PAGES=true \
NEXT_PUBLIC_BASE_PATH='' \
NEXT_PUBLIC_SITE_URL=https://piegroup.in \
npm run build:github

NEXT_PUBLIC_BASE_PATH='' \
NEXT_PUBLIC_SITE_URL=https://piegroup.in \
npm run verify:github
```

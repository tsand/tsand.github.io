# Personal site

## Development

- Use Node 24 as in CI and the pnpm version pinned in `package.json`.
  Run `pnpm install --frozen-lockfile` in a fresh checkout.
- `pnpm dev` starts Astro locally. Use the URL it prints for this checkout
  (usually `http://localhost:4321`).
- `just check` runs `pnpm build` and verifies the links and PDF in `dist/`.
  Use `pnpm preview` to serve that build or `just preview` to rebuild first.
  Run `just` to list recipes.

## Editing

- Edit the portfolio in `src/pages/index.astro` and metadata in
  `src/layouts/Layout.astro`. Check the description, Open Graph and Twitter
  text together when changing the bio.
- `src/styles/global.css` defines the light and dark palettes and Tailwind v4
  theme via PostCSS. The layout imports Space Grotesk and IBM Plex Serif.
- Use Astro's `Image` with Sharp for images in `src/assets/` and `astro-icon`
  for Iconify icons. Check visual changes at phone and desktop widths in
  light and dark modes. Capture a before and after for layout changes.
- Tailwind scans Markdown too. If a docs edit changes the CSS hash, check
  the generated utilities for words picked up from the prose.

## Publishing

Pushes to `main` run `.github/workflows/astro.yml` with the GitHub Pages
origin and base path. Keep the `/links/*` redirects in `astro.config.mjs`.
The CV build supplies `public/Theisen_Sanders_CV.pdf`. Keep the homepage
download and `/links/cv` pointing to that single public CV.

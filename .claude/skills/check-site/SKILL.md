---
name: check-site
description: Check the built portfolio, short links and public CV download locally, and review visual changes across screen sizes and color schemes.
---

Run from the website checkout. Reuse a successful build if the inputs are unchanged.

```sh
pnpm build
node .claude/skills/check-site/scripts/links.mjs
```

For visual changes, use `pnpm preview` and open the URL Astro prints. Compare
the same phone and desktop viewports before and after. Check light and dark
modes, the portrait crop, text wrapping, button layout and keyboard focus.
Use the built page for short links because Pages serves static redirects.

Report any broken path or visual issue with its viewport and color scheme.
Distinguish local checks from live deployment status. Stop only a preview
you started, unless the user wants it left running.

[private]
default:
    @just --list --unsorted

# Install the locked dependencies
setup:
    pnpm install --frozen-lockfile

# Start Astro with live reload
dev:
    pnpm dev

# Build the site in dist/
build:
    pnpm build

# Build and check the homepage link, redirects and public CV
check: build
    node .claude/skills/check-site/scripts/links.mjs

# Serve a fresh production build locally
preview: build
    pnpm preview

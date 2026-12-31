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

# Build and check the homepage links, redirects and public CV
check: build
    node .claude/skills/check-site/scripts/links.mjs
    node --test links/worker.test.mjs

# Show redirect counts by link and source for the last 30 days
clicks:
    #!/usr/bin/env bash
    set -eo pipefail
    cf analytics_engine sql query --file links/clicks.sql \
        | jq -r '["Link", "Source", "Requests"], (.data[] | [.link, .source, .requests]) | @tsv' \
        | column -t

# Serve a fresh production build locally
preview: build
    pnpm preview

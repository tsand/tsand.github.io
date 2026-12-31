# tsand.github.io

Personal portfolio built with Astro.

```bash
pnpm install
pnpm dev
```

Opens at http://localhost:4321

## Link analytics

Run `just clicks` with a signed-in `cf` CLI, `jq` and `column` to see the last
30 days of redirects by destination and source. Cloudflare Web Analytics
reports page views separately.

The homepage and CVs link to `https://go.theisensanders.com/<link>?from=<source>`.
The Worker counts requests in Analytics Engine and redirects to a fixed URL.
Existing `/links/*` paths use the source `short`. Missing or unknown sources
count as `direct`. Use `?from=test` for checks excluded from the report.
Scanners can add requests. A CV redirect doesn't confirm a download.

GitHub Pages serves the main site. Deploy the Worker separately after changing
the destinations or tracking logic in [links/worker.mjs](links/worker.mjs).

```sh
just check
pnpm --dir links install --frozen-lockfile
pnpm --dir links exec cf deploy
```

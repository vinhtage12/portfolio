# Portfolio

Next.js (App Router) + Supabase, run with Docker behind a Cloudflare Tunnel.

## Layout

```
src/components  shared UI
src/modules     one folder per feature, with its own queries.ts; no index.ts, import the file
src/app         routes: they load content and assemble modules
supabase/       schema (migrations) and first-time content (seed)
```

## First setup

1. `cp .env.example .env.local` and fill it in. `pnpm install` needs `NPM_TOKEN` exported.
2. Create a Supabase project, then run the SQL in `supabase/migrations/` (SQL editor, or `npx supabase link` and `npx supabase db push`).
3. `pnpm seed` uploads images, icons and the CV and inserts the content. It never overwrites existing data.
4. `pnpm dev`

Afterwards edit content in Supabase Studio. Changes show within 5 minutes.

## Deploy

On the VPS, put `SITE_URL`, `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `PORT` and `NPM_TOKEN` in `.env` (no secret key), then:

```bash
set -a; . ./.env; set +a
docker compose up -d --build
```

In the `cloudflared` config on the host, route the hostname to `http://127.0.0.1:${PORT}`.

## Caching on Cloudflare

| Path | Origin `Cache-Control` | Cloudflare |
|---|---|---|
| `/_next/static/*` | 1 year, immutable | cached by default |
| `/files/*` (Storage) | 1 day browser, 7 days edge | cached by default for images, SVG and PDF |
| `/_next/image*` | set by Next | needs a Cache Rule (no file extension in the path) |
| pages, `/api/*` | not cached | leave as is |

In the dashboard add one Cache Rule: when URI Path starts with `/_next/image`, set "Eligible for cache" and keep the origin TTL. To replace a file, upload it under a new name.

## Keeping Supabase awake

Supabase pauses a free project after a week with almost no database activity. A paused project has to be resumed by hand in the dashboard. `GET /api/health` queries the database, and the container health check calls it every 5 minutes, so no cron job is needed while the container runs. To be told when the VPS is down, point an outside monitor at `https://<domain>/api/health`.

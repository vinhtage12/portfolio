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
3. `pnpm seed` uploads images, icons and the CV and inserts the content. It never overwrites existing data; `pnpm seed --overwrite` does, see below.
4. `pnpm dev`

Afterwards edit content in Supabase Studio. Changes show within 5 minutes.

- Icon names in `highlights`, `key_figures` and `system_layers` are the keys of `CONTENT_ICONS` in `src/components/icons/index.tsx`. An unknown name shows a neutral icon.
- `icon` of a technology is a one-color SVG in Storage; the page paints it with its own color.
- `profile.is_open_to_work` shows or hides the "open to interviews" line and the open slot on the timeline.

## Upgrading to the redesigned page

The new version does not run on the old schema, so keep this order:

1. Run `supabase/migrations/20261231120000_ui_redesign.sql`. The old version keeps working on it.
2. `pnpm seed --overwrite` uploads the new images and icons and **replaces the text of every row in `content.json`**, including edits made in Studio. The CV and `github_url` are kept unless their variables are set.
3. Deploy the app.
4. Delete the screenshots that are no longer used: `experiences/` in the `portfolio` bucket, and their originals in Cloudinary. Purge `/files/experiences/*` in Cloudflare, which keeps files for 7 days.

## Local Supabase

Instead of a cloud project, run one in Docker (database, REST, Storage, Studio; no Auth, Realtime or Edge Functions). Deploys never start it.

1. In `.env.local` set `SUPABASE_URL=http://localhost:54321`, and copy `x-anon-key` to `SUPABASE_PUBLISHABLE_KEY` and `x-service-key` to `SUPABASE_SECRET_KEY` from `supabase/compose.yml`.
2. `cp .env.local .env` if you have no `.env`: Compose reads that file.
3. `pnpm supabase:up`
4. `npx supabase db push --db-url "postgresql://postgres:postgres@localhost:54322/postgres?sslmode=disable"`
5. `pnpm seed`, then `pnpm dev`

Studio is at http://localhost:54323. `pnpm supabase:down` stops it and keeps the data; add `-v` to erase it.

To run the app container against it too, set `SUPABASE_URL=http://supabase:8000` in `.env`.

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

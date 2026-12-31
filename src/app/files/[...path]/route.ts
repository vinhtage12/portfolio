import { requireEnv } from '@lib/env';

const BUCKET = 'portfolio';

// Browsers keep a file for a day, Cloudflare for a week. To replace a file
// sooner, upload it under a new name and update the row that points to it.
const CACHE_CONTROL =
  'public, max-age=86400, s-maxage=604800, stale-while-revalidate=86400';
const FORWARDED_HEADERS = ['content-type', 'etag', 'last-modified'];

const notFound = () => {
  return new Response('Not found', {
    status: 404,
    headers: { 'cache-control': 'no-store' }
  });
};

/** Serves the public Storage bucket from our domain so Cloudflare can cache it. */
export const GET = async (
  _request: Request,
  { params }: RouteContext<'/files/[...path]'>
) => {
  const { path } = await params;
  // `..` would climb out of the bucket into the rest of the Storage API.
  const isUnsafe = path.some(segment => {
    return segment === '.' || segment === '..';
  });
  if (isUnsafe) {
    return notFound();
  }

  const upstream = await fetch(
    `${requireEnv('SUPABASE_URL')}/storage/v1/object/public/${BUCKET}/${path.map(encodeURIComponent).join('/')}`,
    { cache: 'no-store' }
  );
  if (!upstream.ok) {
    return notFound();
  }

  const headers = new Headers({
    'cache-control': CACHE_CONTROL,
    'x-content-type-options': 'nosniff',
    // An uploaded SVG must not run scripts on our origin.
    'content-security-policy': "default-src 'none'; style-src 'unsafe-inline'"
  });
  for (const name of FORWARDED_HEADERS) {
    const value = upstream.headers.get(name);
    if (value) {
      headers.set(name, value);
    }
  }
  return new Response(upstream.body, { headers });
};

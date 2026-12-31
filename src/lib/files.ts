/** Public URL of a stored file. It stays on our domain so Cloudflare caches it. */
export const fileUrl = (path: string): string => {
  return `/files/${path}`;
};

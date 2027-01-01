import 'server-only';

import { createClient } from '@supabase/supabase-js';

import { requireEnv } from './env';

/** `revalidate` is the Next data cache lifetime in seconds; 0 disables it. */
export const createSupabase = (revalidate: number) => {
  return createClient(
    requireEnv('SUPABASE_URL'),
    requireEnv('SUPABASE_PUBLISHABLE_KEY'),
    {
      auth: { persistSession: false },
      global: {
        fetch: (input, init) => {
          return fetch(input, { ...init, next: { revalidate } });
        }
      }
    }
  );
};

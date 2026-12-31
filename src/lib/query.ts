import { createSupabase } from './supabase';

/** How long an edit made in Supabase Studio takes to show up. */
const REVALIDATE_SECONDS = 300;

export const createContentClient = () => {
  return createSupabase(REVALIDATE_SECONDS);
};

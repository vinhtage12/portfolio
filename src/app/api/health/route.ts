import { createSupabase } from '@lib/supabase';

export const dynamic = 'force-dynamic';

/**
 * Queries the database on purpose: Supabase pauses a free project that gets no
 * database activity for a week, so calling this keeps it awake.
 */
export const GET = async () => {
  const { error } = await createSupabase(0)
    .from('profile')
    .select('id')
    .single();
  if (error) {
    console.error('Health check failed:', error.message);
    return Response.json({ status: 'error' }, { status: 503 });
  }
  return Response.json({ status: 'ok' });
};

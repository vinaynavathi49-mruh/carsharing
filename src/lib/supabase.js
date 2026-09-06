import { createClient } from '@supabase/supabase-js';

/**
 * DriveShare — Supabase client.
 *
 * Reads configuration from Vite environment variables. When these are not
 * configured (e.g. local development before a project is linked), the client
 * is created but every call will resolve to the configured fallback path in
 * the consuming contexts/services so the UI continues to work with mock data.
 *
 * SECURITY:
 *  - Only the anon (public) key is ever used here. Never import the
 *    service_role key into frontend bundles.
 *  - All per-user authorization is enforced by Row Level Security (RLS)
 *    policies defined in supabase/migrations/008_rls.sql.
 */

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

/**
 * True when real Supabase credentials are configured. Consumers use this to
 * decide whether to hit the live backend or fall back to mock data.
 */
export const isSupabaseConfigured =
  Boolean(supabaseUrl) && Boolean(supabaseAnonKey);

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-anon-key',
  {
    auth: {
      persistSession: true,
      autoRefreshToken: true,
      detectSessionInUrl: true
    }
  }
);

export default supabase;

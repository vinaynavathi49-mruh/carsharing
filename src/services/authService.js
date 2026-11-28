import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { toFriendlyError } from './errors';

/**
 * Maps a DB `profiles` row to the shape the existing UI AuthContext expects.
 */
function mapProfile(row) {
  if (!row) return null;
  return {
    id: row.id,
    name: row.full_name,
    email: row.email,
    phone: row.phone,
    avatar: row.avatar_url,
    role: row.role,
    city: row.city,
    bio: row.bio,
    is_verified: row.is_verified,
    savedCarIds: [] // populated from favorites when needed
  };
}

/**
 * Get the current authenticated Supabase user + their profile row.
 * Returns null when not logged in or Supabase isn't configured.
 */
export async function getCurrentProfile() {
  if (!isSupabaseConfigured) return null;
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;

  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();

  if (error) throw error;
  return { user, profile: mapProfile(data) };
}

export async function getProfileById(id) {
  if (!isSupabaseConfigured) return null;
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return mapProfile(data);
}

/**
 * Sign in with email + password.
 * @returns {{ user, profile }}
 */
export async function signIn(email, password) {
  const { data, error } = await supabase.auth.signInWithPassword({ email, password });
  if (error) throw toFriendlyError(error, 'Unable to sign in.');
  const profile = await fetchProfileForUser(data.user);
  return { user: data.user, profile };
}

/**
 * Build the Google OAuth authorization URL (popup flow).
 * The returned URL is opened in a popup; Supabase redirects back to
 * `/auth/callback` with the session, which the popup page saves to
 * localStorage (shared with the opener) before closing itself.
 *
 * Errors (provider not enabled, `validation_failed`, incomplete config) are
 * translated to a single safe, inline-friendly message so we never hand the
 * caller a URL that would open a popup showing raw Supabase JSON.
 */
export const GOOGLE_CONFIG_ERROR =
  'Google Sign-In is not configured yet in Supabase. Please use Email or Demo Login.';

function isGoogleConfigError(raw) {
  return /validation_failed|not configured|provider[^a-z]*not.*enabled|is not enabled|enterprise|unable to authorize|flow state|redirect[^a-z]*not.*allow|signup[^a-z]*not.*enabled/i.test(
    raw || ''
  );
}

export async function getGoogleOAuthUrl() {
  if (!isSupabaseConfigured) {
    throw new Error(GOOGLE_CONFIG_ERROR);
  }

  let data;
  let error;
  try {
    ({ data, error } = await supabase.auth.signInWithOAuth({
      provider: 'google',
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
        skipBrowserRedirect: true
      }
    }));
  } catch (err) {
    throw new Error(
      isGoogleConfigError(err?.message)
        ? GOOGLE_CONFIG_ERROR
        : toFriendlyError(err, GOOGLE_CONFIG_ERROR).message
    );
  }

  // A missing/error response or a non-HTTP url means the Google provider
  // isn't usable — surface the clean message instead of opening a JSON-error popup.
  if (error || !data?.url || !/^https?:\/\//.test(data.url)) {
    const raw = error?.message || error?.error_description || '';
    throw new Error(
      isGoogleConfigError(raw) ? GOOGLE_CONFIG_ERROR : toFriendlyError(error, GOOGLE_CONFIG_ERROR).message
    );
  }

  return data.url;
}

export async function signUp({ email, password, fullName, phone, city, role = 'guest' }) {
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName, role, phone, city }
    }
  });
  if (error) throw toFriendlyError(error, 'Unable to create account.');
  return { user: data.user };
}

export async function signOut() {
  if (!isSupabaseConfigured) return;
  const { error } = await supabase.auth.signOut();
  if (error) throw error;
}

export async function resetPassword(email) {
  const { error } = await supabase.auth.resetPasswordForEmail(email, {
    redirectTo: `${window.location.origin}/reset-password`
  });
  if (error) throw toFriendlyError(error, 'Unable to send password reset.');
}

export async function updateProfile(id, updates) {
  const { data, error } = await supabase
    .from('profiles')
    .update({
      ...(updates.full_name !== undefined ? { full_name: updates.full_name } : {}),
      ...(updates.phone !== undefined ? { phone: updates.phone } : {}),
      ...(updates.city !== undefined ? { city: updates.city } : {}),
      ...(updates.bio !== undefined ? { bio: updates.bio } : {}),
      ...(updates.avatar_url !== undefined ? { avatar_url: updates.avatar_url } : {})
    })
    .eq('id', id)
    .select()
    .single();
  if (error) throw error;
  return mapProfile(data);
}

async function fetchProfileForUser(user) {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .eq('id', user.id)
    .maybeSingle();
  if (error) throw error;
  return mapProfile(data);
}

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

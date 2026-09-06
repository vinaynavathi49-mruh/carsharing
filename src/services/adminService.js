import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { toFriendlyError } from './errors';

/**
 * Admin-only aggregate queries. These rely on RLS policies that allow the
 * admin to read all rows. Non-admin callers will receive an empty/error
 * result enforced by the database.
 */

export async function getAdminStats() {
  if (!isSupabaseConfigured) {
    return {
      revenue: 14850000,
      bookings: 0,
      cars: 0,
      users: 0,
      hosts: 0,
      guests: 0,
      pendingCarApprovals: 0
    };
  }

  const [
    revenueRes,
    bookingsRes,
    carsRes,
    usersRes,
    hostsRes,
    guestsRes,
    pendingRes
  ] = await Promise.all([
    supabase.from('bookings').select('total_amount').eq('payment_status', 'paid'),
    supabase.from('bookings').select('id', { count: 'exact', head: true }),
    supabase.from('cars').select('id', { count: 'exact', head: true }),
    supabase.from('profiles').select('id', { count: 'exact', head: true }),
    supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'host'),
    supabase.from('profiles').select('id', { count: 'exact', head: true }).eq('role', 'guest'),
    supabase.from('cars').select('id', { count: 'exact', head: true }).eq('status', 'pending')
  ]);

  const revenue = (revenueRes.data || []).reduce((acc, b) => acc + Number(b.total_amount || 0), 0);

  return {
    revenue,
    bookings: bookingsRes.count ?? 0,
    cars: carsRes.count ?? 0,
    users: usersRes.count ?? 0,
    hosts: hostsRes.count ?? 0,
    guests: guestsRes.count ?? 0,
    pendingCarApprovals: pendingRes.count ?? 0
  };
}

/**
 * Fetch all bookings for the admin bookings table (RLS-gated to admins).
 */
export async function getAllBookings() {
  const { data, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw toFriendlyError(error, 'Unable to load bookings.');
  return data || [];
}

/**
 * Fetch all profiles for the admin users table.
 */
export async function getAllProfiles() {
  const { data, error } = await supabase
    .from('profiles')
    .select('*')
    .order('created_at', { ascending: false });
  if (error) throw toFriendlyError(error, 'Unable to load users.');
  return data || [];
}

/**
 * Update a car's status/verified flags (admin moderation).
 */
export async function reviewCar(id, { status, is_verified }) {
  const { error } = await supabase
    .from('cars')
    .update({
      ...(status ? { status } : {}),
      ...(is_verified !== undefined ? { is_verified } : {})
    })
    .eq('id', id);
  if (error) throw toFriendlyError(error, 'Unable to update car.');
}

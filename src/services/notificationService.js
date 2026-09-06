import { supabase } from '../lib/supabase';
import { toFriendlyError } from './errors';

export async function getNotifications(userId) {
  const { data, error } = await supabase
    .from('notifications')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });
  if (error) throw toFriendlyError(error, 'Unable to load notifications.');
  return (data || []).map((n) => ({
    id: n.id,
    type: n.type,
    title: n.title,
    message: n.message,
    relatedBookingId: n.related_booking_id,
    relatedCarId: n.related_car_id,
    isRead: n.is_read,
    createdAt: n.created_at
  }));
}

export async function markAsRead(id) {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('id', id);
  if (error) throw toFriendlyError(error, 'Unable to update notification.');
}

export async function markAllAsRead(userId) {
  const { error } = await supabase
    .from('notifications')
    .update({ is_read: true })
    .eq('user_id', userId)
    .eq('is_read', false);
  if (error) throw toFriendlyError(error, 'Unable to update notifications.');
}

/**
 * Insert a notification for a user. Uses the service via RLS-safe path
 * (user must be the owner to insert their own — but to keep it flexible when
 * triggered from another user's action, this relies on a caller with
 * appropriate access; in practice app-originated notifications use the
 * authenticated sender's own notifications where allowed by RLS).
 */
export async function createNotification({ userId, type, title, message, relatedBookingId, relatedCarId }) {
  const { data, error } = await supabase
    .from('notifications')
    .insert({
      user_id: userId,
      type,
      title,
      message,
      related_booking_id: relatedBookingId || null,
      related_car_id: relatedCarId || null
    })
    .select()
    .single();
  if (error) throw toFriendlyError(error, 'Unable to create notification.');
  return data;
}

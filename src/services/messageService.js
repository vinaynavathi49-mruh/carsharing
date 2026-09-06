import { supabase } from '../lib/supabase';
import { toFriendlyError } from './errors';

/**
 * Get conversations for the current user, joined with the other participant
 * and related booking/car, and the last message for previews.
 */
export async function getConversations(userId) {
  const { data, error } = await supabase
    .from('conversations')
    .select(`
      id, guest_id, host_id, created_at,
      booking:bookings!conversations_booking_id_fkey(
        id, car_id, car_name, status,
        car:cars!bookings_car_id_fkey(id, brand, model)
      )
    `)
    .or(`guest_id.eq.${userId},host_id.eq.${userId}`)
    .order('created_at', { ascending: false });
  if (error) throw toFriendlyError(error, 'Unable to load conversations.');

  return Promise.all(
    (data || []).map(async (cv) => {
      const otherId = cv.guest_id === userId ? cv.host_id : cv.guest_id;
      const { data: other } = await supabase
        .from('profiles')
        .select('id, full_name, avatar_url')
        .eq('id', otherId)
        .maybeSingle();

      const { data: messages } = await supabase
        .from('messages')
        .select('id, sender_id, message, is_read, created_at')
        .eq('conversation_id', cv.id)
        .order('created_at', { ascending: true })
        .limit(50);

      const car = cv.booking?.car;
      // The UI (GuestMessages) renders the "other participant" as a host.
      return {
        id: cv.id,
        hostId: otherId,
        hostName: other?.full_name || 'DriveShare Member',
        hostAvatar: other?.avatar_url,
        carName: car ? `${car.brand} ${car.model}` : cv.booking?.car_name || 'Your booking',
        bookingId: cv.booking?.id,
        status: cv.booking?.status,
        messages: (messages || []).map((m) => ({
          id: m.id,
          sender: m.sender_id === userId ? 'guest' : 'host',
          text: m.message,
          time: new Date(m.created_at).toLocaleTimeString('en-IN', { hour: '2-digit', minute: '2-digit' }),
          isRead: m.is_read
        }))
      };
    })
  );
}

export async function getMessages(conversationId) {
  const { data, error } = await supabase
    .from('messages')
    .select('*')
    .eq('conversation_id', conversationId)
    .order('created_at', { ascending: true });
  if (error) throw error;
  return data || [];
}

export async function sendMessage(conversationId, senderId, text) {
  const { data, error } = await supabase
    .from('messages')
    .insert({ conversation_id: conversationId, sender_id: senderId, message: text, is_read: false })
    .select()
    .single();
  if (error) throw toFriendlyError(error, 'Unable to send message.');
  return data;
}

/**
 * Ensure a conversation exists for a booking and return its id.
 * Participants create only their own conversations (RLS-guarded).
 */
export async function getOrCreateConversation({ bookingId, guestId, hostId }) {
  const { data: existing } = await supabase
    .from('conversations')
    .select('id')
    .eq('booking_id', bookingId)
    .maybeSingle();
  if (existing) return existing.id;

  const { data, error } = await supabase
    .from('conversations')
    .insert({ booking_id: bookingId, guest_id: guestId, host_id: hostId })
    .select('id')
    .single();
  if (error) throw error;
  return data.id;
}

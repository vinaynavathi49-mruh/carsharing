import { supabase } from '../lib/supabase';
import { toFriendlyError } from './errors';

export async function getCarReviews(carId) {
  const { data, error } = await supabase
    .from('reviews')
    .select(`
      id, rating, comment, created_at, car_id, booking_id, reviewer_id,
      reviewer:profiles!reviews_reviewer_id_fkey(id, full_name, avatar_url)
    `)
    .eq('car_id', carId)
    .order('created_at', { ascending: false });
  if (error) throw toFriendlyError(error, 'Unable to load reviews.');
  return (data || []).map((r) => ({
    id: r.id,
    carId: r.car_id,
    bookingId: r.booking_id,
    authorName: r.reviewer?.full_name || 'Guest',
    authorAvatar: r.reviewer?.avatar_url,
    rating: r.rating,
    date: new Date(r.created_at).toLocaleDateString('en-IN', {
      month: 'long', day: 'numeric', year: 'numeric'
    }),
    comment: r.comment
  }));
}

/**
 * Create a review. The DB guard trigger enforces that only a guest with a
 * COMPLETED booking on that car may review.
 */
export async function createReview({ bookingId, carId, rating, comment }) {
  const { data: user } = await supabase.auth.getUser();
  if (!user?.user) throw new Error('You must be signed in to leave a review.');
  const reviewerId = user.user.id;

  const { data, error } = await supabase
    .from('reviews')
    .insert({
      booking_id: bookingId,
      car_id: carId,
      reviewer_id: reviewerId,
      rating,
      comment
    })
    .select()
    .single();
  if (error) throw toFriendlyError(error, 'Unable to submit your review.');
  return data;
}

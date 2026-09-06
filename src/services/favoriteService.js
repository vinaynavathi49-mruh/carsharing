import { supabase } from '../lib/supabase';
import { toFriendlyError } from './errors';

/** Get the ids of cars the current user has favorited. */
export async function getFavorites(userId) {
  const { data, error } = await supabase
    .from('favorites')
    .select('car_id')
    .eq('user_id', userId);
  if (error) throw toFriendlyError(error, 'Unable to load favorites.');
  return (data || []).map((f) => f.car_id);
}

export async function addFavorite(userId, carId) {
  const { error } = await supabase
    .from('favorites')
    .upsert({ user_id: userId, car_id: carId }, { onConflict: 'user_id,car_id' });
  if (error) throw toFriendlyError(error, 'Unable to save car.');
}

export async function removeFavorite(userId, carId) {
  const { error } = await supabase
    .from('favorites')
    .delete()
    .eq('user_id', userId)
    .eq('car_id', carId);
  if (error) throw toFriendlyError(error, 'Unable to remove car.');
}

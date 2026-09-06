import { supabase, isSupabaseConfigured } from '../lib/supabase';
import { toFriendlyError } from './errors';

/**
 * Map a `cars` join row (with owner profile + images) into the camelCase
 * shape the existing UI/CarCard/CarDetails expect.
 */
export function mapCar(row) {
  if (!row) return null;
  const images = (row.images || [])
    .filter(Boolean)
    .map((i) => i.image_url || i)
    .filter(Boolean);

  const owner = row.owner_profile || row.owner || null;

  return {
    id: row.id,
    brand: row.brand,
    model: row.model,
    year: row.year,
    category: row.category,
    tagline: row.tagline,
    description: row.description,
    pricePerDay: Number(row.price_per_day ?? 0),
    deposit: Number(row.security_deposit ?? 0),
    location: row.location,
    address: row.address,
    fuel: row.fuel_type,
    transmission: row.transmission,
    seats: row.seats,
    mileage: row.mileage,
    horsepower: row.horsepower,
    topSpeed: row.top_speed,
    acceleration: row.acceleration,
    doors: row.doors,
    color: row.color,
    features: Array.isArray(row.features) ? row.features : [],
    guidelines: row.guidelines,
    status: row.status,
    isVerified: row.is_verified,
    isSuperhost: row.is_superhost,
    instantBook: row.instant_book,
    featured: row.featured,
    rating: Number(row.rating ?? 0),
    reviewCount: row.review_count ?? 0,
    tripCount: row.trip_count ?? 0,
    images,
    host: owner
      ? {
          id: owner.id,
          name: owner.full_name,
          avatar: owner.avatar_url,
          isSuperhost: owner.is_superhost ?? row.is_superhost,
          joinDate: owner.joined_date,
          responseRate: owner.response_rate,
          responseTime: owner.response_time,
          rating: owner.rating ?? Number(row.rating ?? 0),
          totalTrips: owner.total_trips
        }
      : undefined,
    ownerId: row.owner_id,
    created_at: row.created_at
  };
}

/** Base select joining owner profile + car images. */
const CAR_SELECT = `
  id, owner_id, brand, model, year, category, description, tagline,
  price_per_day, security_deposit, location, address, fuel_type, transmission,
  seats, mileage, horsepower, top_speed, acceleration, doors, color, features,
  guidelines, status, is_verified, is_superhost, instant_book, featured, rating,
  review_count, trip_count, created_at,
  owner_profile:profiles!cars_owner_id_fkey(
    id, full_name, avatar_url
  ),
  images:car_images(id, image_url, is_primary, display_order)
`;

/**
 * Fetch public (active) cars, joined with owner + images.
 */
export async function getCars(filters = {}) {
  let query = supabase
    .from('cars')
    .select(CAR_SELECT)
    .eq('status', 'active')
    .order('featured', { ascending: false })
    .order('rating', { ascending: false });

  if (filters.location && filters.location !== 'All Cities') {
    query = query.eq('location', filters.location);
  }
  if (filters.category && filters.category !== 'all') {
    query = query.eq('category', filters.category);
  }
  if (filters.fuel && filters.fuel !== 'All') {
    query = query.ilike('fuel_type', `%${filters.fuel}%`);
  }
  if (filters.transmission && filters.transmission !== 'All') {
    query = query.ilike('transmission', `%${filters.transmission}%`);
  }
  if (filters.seats && filters.seats !== 'All') {
    if (filters.seats === '7+') {
      query = query.gte('seats', 7);
    } else {
      query = query.eq('seats', parseInt(filters.seats, 10));
    }
  }
  if (filters.minRating) {
    query = query.gte('rating', filters.minRating);
  }
  if (Array.isArray(filters.priceRange)) {
    query = query.gte('price_per_day', filters.priceRange[0]).lte('price_per_day', filters.priceRange[1]);
  }
  if (filters.instantBookOnly) {
    query = query.eq('instant_book', true);
  }
  if (filters.searchQuery) {
    query = query.or(
      `brand.ilike.%${filters.searchQuery}%,model.ilike.%${filters.searchQuery}%,location.ilike.%${filters.searchQuery}%`
    );
  }
  // sort
  if (filters.sortBy === 'price_asc') query = query.order('price_per_day', { ascending: true });
  else if (filters.sortBy === 'price_desc') query = query.order('price_per_day', { ascending: false });
  else if (filters.sortBy === 'rating_desc') query = query.order('rating', { ascending: false });
  else if (filters.sortBy === 'newest') query = query.order('year', { ascending: false });
  else query = query.order('featured', { ascending: false }).order('rating', { ascending: false });

  const { data, error } = await query;
  if (error) throw toFriendlyError(error, 'Unable to load cars.');
  return (data || []).map(mapCar);
}

export async function getCarById(id) {
  const { data, error } = await supabase
    .from('cars')
    .select(CAR_SELECT)
    .eq('id', id)
    .maybeSingle();
  if (error) throw toFriendlyError(error, 'Unable to load this car.');
  return mapCar(data);
}

/**
 * Fetch all cars owned by a given profile id (any status).
 */
export async function getCarsByOwner(ownerId) {
  const { data, error } = await supabase
    .from('cars')
    .select(CAR_SELECT)
    .eq('owner_id', ownerId)
    .order('created_at', { ascending: false });
  if (error) throw toFriendlyError(error, 'Unable to load your cars.');
  return (data || []).map(mapCar);
}

/**
 * Create a car owned by the current authenticated host.
 * @param {object} data  camelCase fields from the AddCar form.
 */
export async function createCar(data) {
  const {
    brand, model, year, category, description, tagline, pricePerDay,
    deposit, location, address, fuel, transmission, seats, mileage,
    horsepower, topSpeed, acceleration, doors, color, features, guidelines,
    imageUrls = data.imageUrls || data.images || []
  } = data;

  const { data: car, error } = await supabase
    .from('cars')
    .insert({
      owner_id: data.ownerId,
      brand, model, year, category, description, tagline,
      price_per_day: pricePerDay,
      security_deposit: deposit || 0,
      location, address,
      fuel_type: fuel,
      transmission, seats, mileage, horsepower, top_speed: topSpeed,
      acceleration, doors, color,
      features: features || [],
      guidelines,
      status: data.status || 'active'
    })
    .select()
    .single();

  if (error) throw toFriendlyError(error, 'Unable to add your car.');

  // Insert image rows
  if (imageUrls && imageUrls.length) {
    const rows = imageUrls.map((url, i) => ({
      car_id: car.id,
      image_url: url,
      is_primary: i === 0,
      display_order: i
    }));
    const { error: imgErr } = await supabase.from('car_images').insert(rows);
    if (imgErr) console.error('Failed to link car images', imgErr);
  }

  // Refetch the car with owner + images joined so the returned object is
  // fully shaped for the UI.
  return getCarById(car.id);
}

export async function updateCar(id, data) {
  const patch = {
    brand: data.brand, model: data.model, year: data.year, category: data.category,
    description: data.description, tagline: data.tagline,
    price_per_day: data.pricePerDay, security_deposit: data.deposit || 0,
    location: data.location, address: data.address,
    fuel_type: data.fuel, transmission: data.transmission, seats: data.seats,
    mileage: data.mileage, horsepower: data.horsepower,
    top_speed: data.topSpeed, acceleration: data.acceleration,
    doors: data.doors, color: data.color, features: data.features || [],
    guidelines: data.guidelines,
    ...(data.status ? { status: data.status } : {})
  };
  const { data: car, error } = await supabase
    .from('cars')
    .update(patch)
    .eq('id', id)
    .select()
    .single();
  if (error) throw toFriendlyError(error, 'Unable to update your car.');
  return mapCar(car);
}

export async function deleteCar(id) {
  const { error } = await supabase.from('cars').delete().eq('id', id);
  if (error) throw toFriendlyError(error, 'Unable to delete your car.');
}

/**
 * Upload an image to Supabase Storage (car-images bucket) and get a
 * public URL. Path: <ownerId>/<carId>-<timestamp>.<ext>
 */
export async function uploadCarImage(file, { ownerId, carId }) {
  const ext = (file.name.split('.').pop() || 'jpg').toLowerCase();
  const path = `${ownerId}/${carId}-${Date.now()}.${ext}`;
  const { error } = await supabase.storage
    .from('car-images')
    .upload(path, file, { upsert: true, contentType: file.type });
  if (error) throw toFriendlyError(error, 'Unable to upload image.');

  const { data } = supabase.storage.from('car-images').getPublicUrl(path);
  return data.publicUrl;
}

export async function getCarImages(carId) {
  const { data, error } = await supabase
    .from('car_images')
    .select('*')
    .eq('car_id', carId)
    .order('display_order');
  if (error) throw error;
  return data || [];
}

/**
 * Check whether a car is bookable for [startDate, endDate] given existing
 * confirmed/active bookings and explicit un-availability ranges.
 */
export async function checkAvailability(carId, startDate, endDate) {
  if (!isSupabaseConfigured) return { available: true, conflicts: [] };

  // 1. overlapping confirmed/active bookings
  const { data: bookingConflicts, error: bErr } = await supabase
    .from('bookings')
    .select('id, start_date, end_date, status')
    .eq('car_id', carId)
    .in('status', ['confirmed', 'active'])
    .lt('start_date', endDate)
    .gt('end_date', startDate);
  if (bErr) throw bErr;

  // 2. explicit unavailable ranges
  const { data: unavail, error: uErr } = await supabase
    .from('car_availability')
    .select('id, start_date, end_date')
    .eq('car_id', carId)
    .eq('is_available', false)
    .lt('start_date', endDate)
    .gt('end_date', startDate);
  if (uErr) throw uErr;

  const conflicts = [...(bookingConflicts || []), ...(unavail || [])];
  return { available: conflicts.length === 0, conflicts };
}

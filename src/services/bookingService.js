import { supabase } from '../lib/supabase';
import { toFriendlyError } from './errors';
import { getCarById, checkAvailability } from './carService';

const UI_STATUS_TO_DB = {
  CONFIRMED: 'confirmed',
  ACTIVE: 'active',
  COMPLETED: 'completed',
  CANCELLED: 'cancelled',
  PENDING: 'pending',
  REJECTED: 'rejected'
};

const DB_STATUS_TO_UI = (s) =>
  ({
    confirmed: 'CONFIRMED',
    active: 'ACTIVE',
    completed: 'COMPLETED',
    cancelled: 'CANCELLED',
    pending: 'PENDING',
    rejected: 'REJECTED'
  }[s] || s);

/**
 * Map a booking row (+ optional joined car) to the UI booking shape.
 */
export function mapBooking(row) {
  if (!row) return null;
  const car = row.car ? mapBookingCar(row.car) : null;
  return {
    id: row.id,
    carId: row.car_id,
    carName: car ? `${car.brand} ${car.model}` : row.car_name,
    carBrand: car ? car.brand : row.car_brand,
    carImage: car ? (car.images?.[0] || '') : row.car_image,
    guestId: row.guest_id,
    guestName: row.guest_profile?.full_name || row.guest_name || 'Guest',
    hostId: row.host_id,
    hostName: row.host_profile?.full_name || row.host_name,
    hostPhone: row.host_profile?.phone,
    hostAvatar: row.host_profile?.avatar_url,
    startDate: row.start_date,
    endDate: row.end_date,
    pickupLocation: row.pickup_location,
    returnLocation: row.return_location,
    days: row.number_of_days,
    pricePerDay: Number(row.daily_rate ?? 0),
    baseFare: Number(row.subtotal ?? 0),
    serviceFee: Number(row.service_fee ?? 0),
    protectionFee: Number(row.insurance_fee ?? 0),
    taxGst: Number(row.tax_amount ?? 0),
    totalAmount: Number(row.total_amount ?? 0),
    status: DB_STATUS_TO_UI(row.status),
    paymentStatus: (row.payment_status || '').toUpperCase(),
    paymentMethod: row.payment_method,
    transactionId: row.transaction_id,
    refundableDeposit: Number(row.security_deposit ?? 0),
    bookedAt: row.created_at,
    car: car ? { ...car, id: row.car_id } : undefined
  };
}

function mapBookingCar(car) {
  return {
    id: car.id,
    brand: car.brand,
    model: car.model,
    pricePerDay: Number(car.price_per_day ?? 0),
    deposit: Number(car.security_deposit ?? 0),
    images: (car.images || []).map((i) => i.image_url).filter(Boolean)
  };
}

const BOOKING_SELECT = `
  id, car_id, guest_id, host_id, start_date, end_date, pickup_location,
  return_location, number_of_days, daily_rate, subtotal, service_fee,
  insurance_fee, tax_amount, total_amount, status, payment_status,
  security_deposit, created_at, transaction_id,
  guest_profile:profiles!bookings_guest_id_fkey(id, full_name, avatar_url),
  host_profile:profiles!bookings_host_id_fkey(id, full_name, phone, avatar_url),
  car:cars!bookings_car_id_fkey(id, brand, model, price_per_day, security_deposit,
    images:car_images(id, image_url))
`;

/**
 * Create a booking for the current authenticated guest.
 * Prices are validated/recomputed where possible; the DB enforces
 * date-overlap and self-booking rules via triggers.
 */
export async function createBooking(data) {
  const {
    carId, guestId, hostId, startDate, endDate, pickupLocation, returnLocation,
    days, protectionTier
  } = data;

  // Validate the car is available (client-side check; DB triggers are the backstop).
  const car = await getCarById(carId);
  if (car && car.ownerId === guestId) {
    throw new Error('You cannot book your own car.');
  }
  const availability = await checkAvailability(carId, startDate, endDate);
  if (!availability.available) {
    throw new Error('The selected dates overlap with an existing booking for this car.');
  }
  if (!car) throw new Error('Selected car is unavailable.');

  // Recompute totals server-side from the car's listed daily rate to avoid
  // trusting client prices for the canonical amounts.
  const computedDays = days || Math.max(1, Math.ceil((new Date(endDate) - new Date(startDate)) / 86400000));
  const dailyRate = car.pricePerDay;
  const base = dailyRate * computedDays;
  const service = Math.round(base * 0.05);
  const ins = protectionTier === 'premium' ? 1500 * computedDays : 600 * computedDays;
  const sub = base + service + ins;
  const tax = Math.round(sub * 0.18);
  const total = sub + tax;

  const { data: booking, error } = await supabase
    .from('bookings')
    .insert({
      car_id: carId,
      guest_id: guestId,
      host_id: hostId || car.ownerId,
      start_date: startDate,
      end_date: endDate,
      pickup_location: pickupLocation,
      return_location: returnLocation,
      number_of_days: computedDays,
      daily_rate: dailyRate,
      subtotal: base,
      service_fee: service,
      insurance_fee: ins,
      tax_amount: tax,
      total_amount: total,
      status: 'confirmed',
      payment_status: 'paid'
    })
    .select()
    .single();

  if (error) throw toFriendlyError(error, 'Unable to create the booking.');

  // Record a payment row.
  const { error: payErr } = await supabase.from('payments').insert({
    booking_id: booking.id,
    user_id: guestId,
    amount: total,
    currency: 'INR',
    provider: 'wallet',
    transaction_id: 'TXN-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
    status: 'paid'
  });
  if (payErr) console.error('Failed to record payment', payErr);

  return mapBooking(booking);
}

export async function getBookingById(id) {
  const { data, error } = await supabase
    .from('bookings')
    .select(BOOKING_SELECT)
    .eq('id', id)
    .maybeSingle();
  if (error) throw error;
  return mapBooking(data);
}

export async function getGuestBookings(userId) {
  const { data, error } = await supabase
    .from('bookings')
    .select(BOOKING_SELECT)
    .eq('guest_id', userId)
    .order('start_date', { ascending: false });
  if (error) throw error;
  return (data || []).map(mapBooking);
}

export async function getHostBookings(hostUserId) {
  // Host sees bookings tied to their own profile id (host_id).
  const { data, error } = await supabase
    .from('bookings')
    .select(BOOKING_SELECT)
    .eq('host_id', hostUserId)
    .order('start_date', { ascending: false });
  if (error) throw error;
  return (data || []).map(mapBooking);
}

export async function cancelBooking(bookingId, reason = 'Guest requested cancellation') {
  const { data, error } = await supabase
    .from('bookings')
    .update({ status: 'cancelled', payment_status: 'refunded' })
    .eq('id', bookingId)
    .select()
    .single();
  if (error) throw toFriendlyError(error, 'Unable to cancel the booking.');
  return mapBooking(data);
}

export async function updateBookingStatus(bookingId, newStatus) {
  const dbStatus = UI_STATUS_TO_DB[newStatus] || newStatus;
  const { data, error } = await supabase
    .from('bookings')
    .update({ status: dbStatus })
    .eq('id', bookingId)
    .select()
    .single();
  if (error) throw toFriendlyError(error, 'Unable to update booking status.');
  return mapBooking(data);
}

// Re-export availability check for convenience from booking flows.
export { checkAvailability };

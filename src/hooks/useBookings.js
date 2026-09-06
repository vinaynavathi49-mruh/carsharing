import { useCallback, useState } from 'react';
import * as bookingService from '../services/bookingService';
import { isSupabaseConfigured } from '../lib/supabase';

export function useBookings() {
  const [bookings] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const loadAll = useCallback(async () => {
    if (!isSupabaseConfigured) return [];
    return bookings; // all bookings are resolved via guest/host scoped fetches
  }, [bookings]);

  const getGuestBookings = useCallback(async (userId) => {
    if (!isSupabaseConfigured) return [];
    setLoading(true);
    setError(null);
    try {
      const result = await bookingService.getGuestBookings(userId);
      return result;
    } catch (e) {
      setError(e);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const getHostBookings = useCallback(async (hostId) => {
    if (!isSupabaseConfigured) return [];
    setLoading(true);
    setError(null);
    try {
      const result = await bookingService.getHostBookings(hostId);
      return result;
    } catch (e) {
      setError(e);
      return [];
    } finally {
      setLoading(false);
    }
  }, []);

  const createBooking = useCallback(async (data) => {
    if (!isSupabaseConfigured) return null;
    const booking = await bookingService.createBooking(data);
    return booking;
  }, []);

  const cancelBooking = useCallback(async (id, reason) => {
    if (!isSupabaseConfigured) return null;
    const b = await bookingService.cancelBooking(id, reason);
    return b;
  }, []);

  const updateBookingStatus = useCallback(async (id, status) => {
    if (!isSupabaseConfigured) return null;
    const b = await bookingService.updateBookingStatus(id, status);
    return b;
  }, []);

  const getBookingById = useCallback(async (id) => {
    if (!isSupabaseConfigured) return null;
    return bookingService.getBookingById(id);
  }, []);

  const checkAvailability = useCallback(async (carId, s, e) => {
    if (!isSupabaseConfigured) return { available: true, conflicts: [] };
    return bookingService.checkAvailability(carId, s, e);
  }, []);

  return {
    bookings,
    loading,
    error,
    loadAll,
    getGuestBookings,
    getHostBookings,
    createBooking,
    cancelBooking,
    updateBookingStatus,
    getBookingById,
    checkAvailability
  };
}

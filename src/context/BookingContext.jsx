import React, { createContext, useContext, useState, useEffect, useMemo, useCallback } from 'react';
import { MOCK_BOOKINGS } from '../data/mockBookings';
import * as bookingService from '../services/bookingService';
import { getAllBookings } from '../services/adminService';
import { isSupabaseConfigured } from '../lib/supabase';
import { useAuth } from './AuthContext';
import { useToast } from './ToastContext';

const BookingContext = createContext();

const DB_STATUS_TO_UI = (s) =>
  ({ confirmed: 'CONFIRMED', active: 'ACTIVE', completed: 'COMPLETED', cancelled: 'CANCELLED', pending: 'PENDING', rejected: 'REJECTED' }[s] || s);

function mapAdminBooking(row) {
  return {
    id: row.id,
    carId: row.car_id,
    carName: row.car_name || 'Vehicle',
    carBrand: row.car_brand || '',
    carImage: row.car_image || '',
    guestId: row.guest_id,
    guestName: row.guest_name || 'Guest',
    hostId: row.host_id,
    hostName: row.host_name || 'Host',
    startDate: row.start_date,
    endDate: row.end_date,
    days: row.number_of_days,
    pricePerDay: Number(row.daily_rate ?? 0),
    baseFare: Number(row.subtotal ?? 0),
    serviceFee: Number(row.service_fee ?? 0),
    taxGst: Number(row.tax_amount ?? 0),
    totalAmount: Number(row.total_amount ?? 0),
    status: DB_STATUS_TO_UI(row.status),
    paymentStatus: (row.payment_status || '').toUpperCase()
  };
}

export function BookingProvider({ children }) {
  const { currentUser } = useAuth();
  const { addToast } = useToast();

  const [bookings, setBookings] = useState(() => {
    const saved = localStorage.getItem('driveshare_bookings');
    if (saved && !isSupabaseConfigured) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved bookings', e);
      }
    }
    return isSupabaseConfigured ? [] : MOCK_BOOKINGS;
  });

  const [loading, setLoading] = useState(isSupabaseConfigured);

  // Hydrate bookings from Supabase based on the authenticated role.
  useEffect(() => {
    if (!isSupabaseConfigured || !currentUser?.id) return;

    let active = true;
    (async () => {
      setLoading(true);
      try {
        let data = [];
        if (currentUser.role === 'guest') {
          data = await bookingService.getGuestBookings(currentUser.id);
        } else if (currentUser.role === 'host') {
          data = await bookingService.getHostBookings(currentUser.id);
        } else if (currentUser.role === 'admin') {
          // Admin sees all bookings on their dashboard.
          const rows = await getAllBookings();
          data = rows.map((r) => mapAdminBooking(r));
        }
        if (active) setBookings(data);
      } catch (e) {
        console.error('Failed to load bookings', e);
      } finally {
        if (active) setLoading(false);
      }
    })();

    return () => { active = false; };
  }, [currentUser?.id, currentUser?.role]);

  useEffect(() => {
    if (!isSupabaseConfigured) {
      localStorage.setItem('driveshare_bookings', JSON.stringify(bookings));
    } else if (currentUser) {
      localStorage.setItem('driveshare_bookings', JSON.stringify(bookings));
    }
  }, [bookings, isSupabaseConfigured, currentUser]);

  const createBooking = useCallback(
    async (bookingData) => {
      if (isSupabaseConfigured && currentUser?.id) {
        try {
          const newBooking = await bookingService.createBooking(bookingData);
          setBookings((prev) =>
            [newBooking, ...prev.filter((b) => b.id !== newBooking.id)]
          );
          addToast({
            title: 'Booking Confirmed!',
            message: `Your reservation is confirmed. Booking ID: ${newBooking.id}`,
            type: 'success',
            duration: 5000
          });
          return newBooking;
        } catch (err) {
          addToast({
            title: 'Booking failed',
            message: err.message,
            type: 'error',
            duration: 5000
          });
          return null;
        }
      }

      // Legacy mock path (no Supabase).
      const newBookingId = 'DS-BK-' + Math.floor(1000 + Math.random() * 9000);
      const newBooking = {
        id: newBookingId,
        status: 'CONFIRMED',
        paymentStatus: 'PAID',
        bookedAt: new Date().toISOString(),
        transactionId: 'TXN-' + Math.random().toString(36).substring(2, 10).toUpperCase(),
        qrCodeString: `DRIVESHARE:${newBookingId}:${bookingData.guestName}:${bookingData.carBrand}:${bookingData.startDate}`,
        ...bookingData
      };
      setBookings((prev) => [newBooking, ...prev]);
      addToast({
        title: 'Booking Confirmed!',
        message: `Your reservation for ${newBooking.carName} is confirmed. Booking ID: ${newBookingId}`,
        type: 'success',
        duration: 5000
      });
      return newBooking;
    },
    [isSupabaseConfigured, currentUser, addToast]
  );

  const cancelBooking = useCallback(
    async (bookingId, reason = 'Guest requested cancellation') => {
      if (isSupabaseConfigured) {
        try {
          const updated = await bookingService.cancelBooking(bookingId, reason);
          setBookings((prev) => prev.map((b) => (b.id === bookingId ? updated : b)));
        } catch (err) {
          addToast({ title: 'Could not cancel booking', message: err.message, type: 'error' });
          return;
        }
      } else {
        setBookings((prev) =>
          prev.map((b) =>
            b.id === bookingId
              ? { ...b, status: 'CANCELLED', cancellationReason: reason, cancelledAt: new Date().toISOString() }
              : b
          )
        );
      }
      addToast({
        title: 'Booking Cancelled',
        message: `Reservation #${bookingId} was successfully cancelled. Full refund initiated.`,
        type: 'warning'
      });
    },
    [isSupabaseConfigured, addToast]
  );

  const updateBookingStatus = useCallback(
    async (bookingId, newStatus) => {
      if (isSupabaseConfigured) {
        try {
          const updated = await bookingService.updateBookingStatus(bookingId, newStatus);
          setBookings((prev) => prev.map((b) => (b.id === bookingId ? updated : b)));
        } catch (err) {
          addToast({ title: 'Could not update status', message: err.message, type: 'error' });
          return;
        }
      } else {
        setBookings((prev) =>
          prev.map((b) => (b.id === bookingId ? { ...b, status: newStatus } : b))
        );
      }
      addToast({
        title: 'Status Updated',
        message: `Booking #${bookingId} updated.`,
        type: 'info'
      });
    },
    [isSupabaseConfigured, addToast]
  );

  const getBookingById = useCallback(
    (bookingId) => bookings.find((b) => b.id === bookingId),
    [bookings]
  );

  const guestBookings = useMemo(() => {
    if (!currentUser) return [];
    return bookings.filter(
      (b) => b.guestId === currentUser.id || b.guestName === currentUser.name
    );
  }, [bookings, currentUser]);

  const hostBookings = useMemo(() => {
    if (!currentUser) return [];
    return bookings.filter(
      (b) => b.hostId === currentUser.id || currentUser.role === 'host'
    );
  }, [bookings, currentUser]);

  const upcomingGuestTrip = useMemo(() => {
    return guestBookings.find(
      (b) => b.status === 'CONFIRMED' || b.status === 'ACTIVE'
    ) || null;
  }, [guestBookings]);

  const value = {
    bookings,
    guestBookings,
    hostBookings,
    upcomingGuestTrip,
    loading,
    createBooking,
    cancelBooking,
    updateBookingStatus,
    getBookingById
  };

  return <BookingContext.Provider value={value}>{children}</BookingContext.Provider>;
}

export function useBookings() {
  const context = useContext(BookingContext);
  if (!context) {
    throw new Error('useBookings must be used within a BookingProvider');
  }
  return context;
}

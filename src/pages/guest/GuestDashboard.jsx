import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import { useCars } from '../../context/CarContext';
import StatCard from '../../components/common/StatCard';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import BookingTicketQR from '../../components/booking/BookingTicketQR';
import CarCard from '../../components/car/CarCard';
import {
  CalendarCheck,
  TrendingUp,
  Heart,
  Star,
  MapPin,
  Clock,
  ArrowRight,
  Car,
  ShieldCheck,
  Sparkles,
  QrCode
} from 'lucide-react';

export default function GuestDashboard() {
  const { currentUser } = useAuth();
  const { guestBookings, upcomingGuestTrip } = useBookings();
  const { savedCars, cars } = useCars();

  const totalSpent = guestBookings.reduce((acc, b) => acc + (b.totalAmount || 0), 0);
  const completedCount = guestBookings.filter(b => b.status === 'COMPLETED').length;
  const recommendedCars = cars.slice(0, 3);

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-dark-900 via-dark-850 to-dark-900 border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="space-y-1.5 z-10">
          <Badge variant="cyan" size="sm">GUEST HUB</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Welcome back, {currentUser?.name}!
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Driving License verified • {completedCount} journeys completed with DriveShare
          </p>
        </div>

        <div className="flex items-center gap-3 z-10">
          <Link to="/explore">
            <Button variant="primary" size="md" icon={Car} className="shadow-glow-cyan">
              Book a New Ride
            </Button>
          </Link>
        </div>
      </div>

      {/* Metric Stat Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Journeys"
          value={currentUser?.tripsCount || guestBookings.length}
          subtitle="All-time bookings"
          icon={CalendarCheck}
          accentColor="cyan"
        />
        <StatCard
          title="Total Spent"
          value={`₹${totalSpent.toLocaleString('en-IN')}`}
          subtitle="Inclusive of insurance"
          icon={TrendingUp}
          accentColor="indigo"
        />
        <StatCard
          title="Saved Cars"
          value={savedCars.length}
          subtitle="In your wishlist"
          icon={Heart}
          accentColor="rose"
        />
        <StatCard
          title="Driver Rating"
          value="4.95 ★"
          subtitle="5-Star Verified Guest"
          icon={Star}
          accentColor="amber"
        />
      </div>

      {/* UPCOMING ACTIVE TRIP SPOTLIGHT */}
      {upcomingGuestTrip && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-cyan-400 animate-pulse" />
              <h2 className="text-lg font-bold text-white font-display">
                Next Upcoming Journey
              </h2>
            </div>
            <Link to={`/guest/bookings`} className="text-xs font-bold text-cyan-400 hover:underline">
              Manage Booking &rarr;
            </Link>
          </div>

          <BookingTicketQR booking={upcomingGuestTrip} />
        </div>
      )}

      {/* RECENT BOOKINGS & SPENDING BREAKDOWN */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* Left: Recent Bookings List */}
        <div className="lg:col-span-8 space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-white font-display">
              Recent Bookings History
            </h3>
            <Link to="/guest/bookings" className="text-xs font-bold text-cyan-400 hover:underline">
              View All ({guestBookings.length})
            </Link>
          </div>

          {guestBookings.length === 0 ? (
            <div className="p-8 rounded-2xl bg-dark-900/60 border border-white/5 text-center">
              <p className="text-xs text-slate-400">No bookings yet. Explore our fleet to book your first supercar!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {guestBookings.slice(0, 3).map((b) => (
                <div
                  key={b.id}
                  className="p-4 rounded-2xl bg-dark-900/80 border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                >
                  <div className="flex items-center gap-3.5">
                    <img
                      src={b.carImage}
                      alt={b.carName}
                      className="w-16 h-12 rounded-xl object-cover border border-white/10 shrink-0"
                    />
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="text-xs font-bold text-white">{b.carName}</span>
                        <Badge
                          variant={b.status === 'CONFIRMED' ? 'cyan' : b.status === 'COMPLETED' ? 'emerald' : 'rose'}
                          size="sm"
                        >
                          {b.status}
                        </Badge>
                      </div>
                      <p className="text-[11px] text-slate-400 mt-0.5">
                        {b.startDate} to {b.endDate} ({b.days} days) • {b.pickupLocation}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-2 sm:pt-0 border-white/5">
                    <span className="text-sm font-black text-white font-display">
                      ₹{b.totalAmount?.toLocaleString('en-IN')}
                    </span>
                    <Link to={`/guest/booking/${b.id}`}>
                      <Button variant="outline" size="sm">
                        Details
                      </Button>
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right: Recommended Vehicles */}
        <div className="lg:col-span-4 space-y-4">
          <h3 className="text-base font-bold text-white font-display">
            Recommended For You
          </h3>

          <div className="space-y-3">
            {recommendedCars.map((c) => (
              <Link
                key={c.id}
                to={`/car/${c.id}`}
                className="flex items-center gap-3 p-3 rounded-2xl bg-dark-900/70 border border-white/10 hover:border-cyan-500/40 transition-all group"
              >
                <img
                  src={c.images?.[0]}
                  alt={c.model}
                  className="w-16 h-12 rounded-xl object-cover border border-white/10 shrink-0 group-hover:scale-105 transition-transform"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-bold text-cyan-400 uppercase">{c.brand}</span>
                  <h4 className="text-xs font-bold text-white truncate">{c.model}</h4>
                  <div className="flex items-center justify-between mt-1">
                    <span className="text-xs font-black text-slate-200">₹{c.pricePerDay.toLocaleString('en-IN')} / d</span>
                    <span className="text-[10px] text-slate-400">{c.location}</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

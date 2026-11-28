import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import { useCars } from '../../context/CarContext';
import StatCard from '../../components/common/StatCard';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SectionHeading, { Kicker } from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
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
  ShieldCheck,
  Sparkles,
  QrCode
} from 'lucide-react';

const STATUS_BADGE = {
  CONFIRMED: 'emerald',
  ACTIVE: 'emerald',
  COMPLETED: 'slate',
  CANCELLED: 'rose',
};
const badgeVariant = (status) => STATUS_BADGE[status] || 'amber';

export default function GuestDashboard() {
  const { currentUser } = useAuth();
  const { guestBookings, upcomingGuestTrip } = useBookings();
  const { savedCars, cars } = useCars();

  const totalSpent = guestBookings.reduce((acc, b) => acc + (b.totalAmount || 0), 0);
  const completedCount = guestBookings.filter(b => b.status === 'COMPLETED').length;
  const recommendedCars = cars.slice(0, 3);

  return (
    <div className="space-y-10 sm:space-y-14 max-w-6xl mx-auto">
      <SectionHeading
        kicker="My Trips"
        title="Welcome back,"
        titleAccent={`${currentUser?.name || ''}!`}
        description={`Driving License verified • ${completedCount} journeys completed with DriveShare`}
        linkLabel="Book a New Ride"
        linkTo="/explore"
      />

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <Reveal delay={0.05}>
          <StatCard
            title="Total Journeys"
            value={currentUser?.tripsCount || guestBookings.length}
            subtitle="All-time bookings"
            icon={CalendarCheck}
            accentColor="cyan"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <StatCard
            title="Total Spent"
            value={`₹${totalSpent.toLocaleString('en-IN')}`}
            subtitle="Inclusive of insurance"
            icon={TrendingUp}
            accentColor="indigo"
          />
        </Reveal>
        <Reveal delay={0.15}>
          <StatCard
            title="Saved Cars"
            value={savedCars.length}
            subtitle="In your wishlist"
            icon={Heart}
            accentColor="rose"
          />
        </Reveal>
        <Reveal delay={0.2}>
          <StatCard
            title="Driver Rating"
            value="4.95 ★"
            subtitle="5-Star Verified Guest"
            icon={Star}
            accentColor="amber"
          />
        </Reveal>
      </div>

      {upcomingGuestTrip && (
        <section className="space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div className="flex items-center gap-3">
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-60" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-cyan-400" />
              </span>
              <h2 className="display text-xl sm:text-2xl text-white tracking-tight">
                Next Upcoming Journey
              </h2>
            </div>
            <Link
              to="/guest/bookings"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-cyan-400 transition-colors tracking-wide uppercase border-b border-white/15 hover:border-cyan-400/50 pb-0.5 shrink-0"
            >
              Manage Booking
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          <Reveal>
            <BookingTicketQR booking={upcomingGuestTrip} />
          </Reveal>
        </section>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
        <div className="lg:col-span-8 space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <Kicker className="block mb-2">Recent Bookings History</Kicker>
              <h3 className="display text-xl sm:text-2xl text-white tracking-tight">
                Your Latest Trips
              </h3>
            </div>
            <Link
              to="/guest/bookings"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-cyan-400 transition-colors tracking-wide uppercase border-b border-white/15 hover:border-cyan-400/50 pb-0.5 shrink-0"
            >
              View All ({guestBookings.length})
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>

          {guestBookings.length === 0 ? (
            <div className="p-10 rounded-2xl glass-panel text-center">
              <p className="text-xs text-slate-400">No bookings yet. Explore our fleet to book your first supercar!</p>
            </div>
          ) : (
            <div className="space-y-3">
              {guestBookings.slice(0, 3).map((b, i) => (
                <Reveal key={b.id} delay={i * 0.06} y={16}>
                  <div className="relative p-4 sm:p-5 rounded-2xl glass-card glass-card-hover flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6 overflow-hidden group">
                    <span
                      className="display absolute -top-4 right-3 text-5xl font-black text-white/[0.04] group-hover:text-cyan-500/10 transition-colors duration-500 select-none"
                      aria-hidden="true"
                    >
                      {String(i + 1).padStart(2, '0')}
                    </span>
                    <img
                      src={b.carImage}
                      alt={b.carName}
                      className="w-full sm:w-28 h-24 sm:h-16 rounded-xl object-cover border border-white/10 shrink-0"
                    />
                    <div className="flex-1 min-w-0 space-y-1.5">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="kicker text-cyan-400">{b.id}</span>
                        <Badge variant={badgeVariant(b.status)} size="sm">{b.status}</Badge>
                      </div>
                      <h4 className="display text-base sm:text-lg text-white tracking-tight">{b.carName}</h4>
                      <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-[11px] text-slate-400">
                        <span className="inline-flex items-center gap-1.5">
                          <CalendarCheck className="w-3.5 h-3.5 text-cyan-400/80" />
                          {b.startDate} &rarr; {b.endDate}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <Clock className="w-3.5 h-3.5 text-cyan-400/80" />
                          {b.days} days
                        </span>
                        <span className="inline-flex items-center gap-1.5 truncate">
                          <MapPin className="w-3.5 h-3.5 text-cyan-400/80 shrink-0" />
                          {b.pickupLocation}
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-4 sm:flex-col sm:items-end sm:justify-center border-t sm:border-t-0 sm:border-l border-white/[0.06] pt-3 sm:pt-0 sm:pl-6 shrink-0">
                      <div className="text-left sm:text-right">
                        <span className="kicker text-slate-500 block">Total Paid</span>
                        <span className="display text-lg text-white tracking-tight">
                          ₹{b.totalAmount?.toLocaleString('en-IN')}
                        </span>
                      </div>
                      <Link to={`/guest/booking/${b.id}`}>
                        <Button variant="outline" size="sm">
                          Details
                        </Button>
                      </Link>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          )}
        </div>

        <div className="lg:col-span-4 space-y-5">
          <div className="flex items-end justify-between gap-4">
            <div>
              <Kicker className="block mb-2">Recommended For You</Kicker>
              <h3 className="display text-xl sm:text-2xl text-white tracking-tight">Curated Picks</h3>
            </div>
            <span className="kicker text-slate-500 hidden sm:block">{recommendedCars.length} Vehicles</span>
          </div>

          <div className="space-y-3">
            {recommendedCars.map((c, i) => (
              <Reveal key={c.id} delay={i * 0.06} y={16}>
                <Link
                  to={`/car/${c.id}`}
                  className="group flex items-center gap-4 p-3 rounded-2xl glass-panel hover:border-cyan-500/30 hover:bg-dark-900/80 transition-all duration-500"
                >
                  <div className="w-24 h-16 rounded-xl overflow-hidden border border-white/10 shrink-0 bg-dark-950 car-zoom">
                    <img src={c.images?.[0]} alt={c.model} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <span className="kicker text-cyan-400 block">{c.brand}</span>
                    <h4 className="display text-sm sm:text-base text-white truncate group-hover:text-cyan-300 transition-colors">
                      {c.model}
                    </h4>
                    <div className="flex items-center justify-between gap-2 mt-1.5">
                      <span className="text-[10px] text-slate-400 truncate inline-flex items-center gap-1">
                        <MapPin className="w-3 h-3 text-cyan-400/80 shrink-0" />
                        {c.location}
                      </span>
                      <span className="text-xs font-black text-slate-200 shrink-0">
                        ₹{c.pricePerDay.toLocaleString('en-IN')} <span className="font-medium text-slate-500">/ d</span>
                      </span>
                    </div>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all duration-300 shrink-0" />
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
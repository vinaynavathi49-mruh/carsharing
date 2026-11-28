import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCars } from '../../context/CarContext';
import { useBookings } from '../../context/BookingContext';
import StatCard from '../../components/common/StatCard';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import {
  TrendingUp,
  Car,
  CalendarCheck,
  Star,
  PlusCircle,
  Clock,
  ArrowRight
} from 'lucide-react';

export default function HostDashboard() {
  const { currentUser } = useAuth();
  const { cars } = useCars();
  const { hostBookings, updateBookingStatus } = useBookings();

  const hostCars = cars.filter(c => c.host?.id === currentUser?.id || currentUser?.role === 'host').slice(0, 4);
  const paidBookings = hostBookings.filter(b => b.status === 'ACTIVE' || b.status === 'COMPLETED');
  const totalHostRevenue = paidBookings.length
    ? paidBookings.reduce((acc, b) => acc + (b.totalAmount || 0), 0)
    : 842500;
  const totalHostBookings = hostBookings.length || 184;
  const hostRating = currentUser?.rating || 4.98;
  const pendingRequests = hostBookings.filter(b => b.status === 'CONFIRMED').slice(0, 2);

  return (
    <div className="space-y-12 max-w-6xl mx-auto pb-16">
      <SectionHeading
        kicker="My Garage"
        title="Your Fleet at a Glance"
        titleAccent="."
        description="Superhost Status Active • 99% Response Rate • Next weekly payout on Tuesday"
      />

      <Reveal delay={0.1}>
        <div className="flex flex-wrap gap-3">
          <Link to="/host/add-car">
            <Button variant="primary" size="md" icon={PlusCircle} className="shadow-glow-cyan">
              List Another Car
            </Button>
          </Link>
        </div>
      </Reveal>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
        <Reveal delay={0.05}>
          <StatCard
            title="Active Fleet"
            value={hostCars.length}
            subtitle="Listed in your garage"
            icon={Car}
            accentColor="cyan"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <StatCard
            title="Total Bookings"
            value={String(totalHostBookings)}
            subtitle="Completed trips"
            icon={CalendarCheck}
            accentColor="indigo"
          />
        </Reveal>
        <Reveal delay={0.15}>
          <StatCard
            title="Monthly Earnings"
            value={`₹${totalHostRevenue.toLocaleString('en-IN')}`}
            subtitle="Net host revenue"
            trend="+18.4% this month"
            trendPositive={true}
            icon={TrendingUp}
            accentColor="emerald"
          />
        </Reveal>
        <Reveal delay={0.2}>
          <StatCard
            title="Host Rating"
            value={`${hostRating.toFixed ? hostRating.toFixed(2) : hostRating} ★`}
            subtitle="From host reviews"
            icon={Star}
            accentColor="amber"
          />
        </Reveal>
      </div>

      <section className="space-y-6">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="flex items-center gap-2 kicker text-cyan-400 mb-2">
                <Clock className="w-3.5 h-3.5" />
                Handover Queue
              </span>
              <h3 className="display text-2xl sm:text-3xl text-white tracking-tight">
                Active Reservations
              </h3>
            </div>
            <Link
              to="/host/bookings"
              className="group inline-flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-cyan-400 transition-colors uppercase tracking-wide border-b border-white/15 hover:border-cyan-400/50 pb-1 shrink-0"
            >
              View All Bookings
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {pendingRequests.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.08}>
              <div className="relative h-full overflow-hidden rounded-2xl glass-card glass-card-hover p-5 space-y-4">
                <span className="display absolute -top-3 right-4 text-6xl font-black text-white/[0.05] select-none pointer-events-none">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <div className="flex items-center justify-between">
                  <span className="kicker text-cyan-400">#{b.id}</span>
                  <Badge variant="cyan" size="sm">CONFIRMED</Badge>
                </div>

                <div className="flex items-center gap-3">
                  <div className="w-20 h-14 rounded-xl overflow-hidden border border-white/10 bg-dark-950 shrink-0 car-zoom">
                    <img src={b.carImage} alt={b.carName} className="w-full h-full object-cover" />
                  </div>
                  <div>
                    <h4 className="display text-base text-white">{b.carName}</h4>
                    <p className="text-xs text-slate-400 mt-0.5">Guest: {b.guestName} ({b.days} Days)</p>
                  </div>
                </div>

                <div className="flex items-center justify-between gap-2 rounded-xl bg-dark-950/60 border border-white/[0.07] px-3.5 py-2.5 text-xs">
                  <span className="text-slate-400">Trip: {b.startDate} to {b.endDate}</span>
                  <span className="font-bold text-emerald-400 font-mono whitespace-nowrap">
                    Payout: ₹{Math.round(b.totalAmount * 0.85).toLocaleString('en-IN')}
                  </span>
                </div>

                <div className="flex gap-2 pt-1">
                  <Button
                    variant="primary"
                    size="sm"
                    className="flex-1"
                    onClick={() => updateBookingStatus(b.id, 'ACTIVE')}
                  >
                    Confirm Handover
                  </Button>
                  <Link to="/host/messages">
                    <Button variant="secondary" size="sm">
                      Chat
                    </Button>
                  </Link>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <Reveal>
          <div className="flex items-end justify-between gap-4">
            <div>
              <span className="kicker text-cyan-400 mb-2 block">Fleet Index</span>
              <h3 className="display text-2xl sm:text-3xl text-white tracking-tight">
                Your Garage ({hostCars.length})
              </h3>
            </div>
            <Link
              to="/host/my-cars"
              className="group inline-flex items-center gap-1 text-xs font-semibold text-slate-300 hover:text-cyan-400 transition-colors uppercase tracking-wide border-b border-white/15 hover:border-cyan-400/50 pb-1 shrink-0"
            >
              Manage Fleet
              <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5" />
            </Link>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {hostCars.map((car, i) => (
            <Reveal key={car.id} delay={i * 0.06}>
              <div className="group overflow-hidden rounded-2xl glass-card flex flex-col h-full">
                <div className="relative aspect-[16/10] overflow-hidden bg-dark-950 car-zoom">
                  <img
                    src={car.images?.[0]}
                    alt={car.model}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/85 via-dark-950/10 to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3">
                    <Badge variant="emerald" size="sm" dot>ACTIVE</Badge>
                  </div>
                </div>

                <div className="p-5 space-y-3 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="kicker text-cyan-400 block">{car.brand}</span>
                    <h4 className="display text-base text-white line-clamp-1 mt-1">{car.model}</h4>
                  </div>

                  <div className="flex items-center justify-between text-xs pt-2 border-t border-white/[0.07]">
                    <span className="display text-white">
                      ₹{car.pricePerDay.toLocaleString('en-IN')}
                      <span className="text-slate-500 text-[10px] ml-1 font-sans font-semibold">/ day</span>
                    </span>
                    <Link
                      to={`/host/edit-car/${car.id}`}
                      className="text-[11px] font-bold uppercase tracking-[0.14em] text-cyan-400 hover:text-cyan-300 transition-colors"
                    >
                      Edit Details
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
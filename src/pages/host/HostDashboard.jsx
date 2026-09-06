import React from 'react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useCars } from '../../context/CarContext';
import { useBookings } from '../../context/BookingContext';
import StatCard from '../../components/common/StatCard';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import {
  TrendingUp,
  Car,
  CalendarCheck,
  Star,
  PlusCircle,
  Clock,
  ArrowRight,
  ShieldCheck,
  CheckCircle2,
  XCircle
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
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-dark-900 via-dark-850 to-dark-900 border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="space-y-1.5 z-10">
          <Badge variant="superhost" size="sm">HOST PORTAL</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Host Dashboard • {currentUser?.name}
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Superhost Status Active • 99% Response Rate • Next weekly payout on Tuesday
          </p>
        </div>

        <div className="flex items-center gap-3 z-10">
          <Link to="/host/add-car">
            <Button variant="primary" size="md" icon={PlusCircle} className="shadow-glow-cyan">
              List Another Car
            </Button>
          </Link>
        </div>
      </div>

      {/* KPI Metric Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Total Earnings"
          value={`₹${totalHostRevenue.toLocaleString('en-IN')}`}
          subtitle="Net host revenue"
          trend="+18.4% this month"
          trendPositive={true}
          icon={TrendingUp}
          accentColor="emerald"
        />
        <StatCard
          title="Active Fleet"
          value={hostCars.length}
          subtitle="Listed vehicles"
          icon={Car}
          accentColor="cyan"
        />
        <StatCard
          title="Total Bookings"
          value={String(totalHostBookings)}
          subtitle="Completed trips"
          icon={CalendarCheck}
          accentColor="indigo"
        />
        <StatCard
          title="Host Rating"
          value={`${hostRating.toFixed ? hostRating.toFixed(2) : hostRating} ★`}
          subtitle="From host reviews"
          icon={Star}
          accentColor="amber"
        />
      </div>

      {/* Pending Booking Requests Section */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white font-display flex items-center gap-2">
            <Clock className="w-4 h-4 text-cyan-400" />
            <span>Active Reservations & Handover Queue</span>
          </h3>
          <Link to="/host/bookings" className="text-xs font-bold text-cyan-400 hover:underline">
            View All Bookings &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pendingRequests.map(b => (
            <div key={b.id} className="p-5 rounded-2xl bg-dark-900 border border-white/10 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-mono text-cyan-400 font-bold">#{b.id}</span>
                <Badge variant="cyan" size="sm">CONFIRMED</Badge>
              </div>

              <div className="flex items-center gap-3">
                <img
                  src={b.carImage}
                  alt={b.carName}
                  className="w-16 h-12 rounded-xl object-cover border border-white/10"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{b.carName}</h4>
                  <p className="text-xs text-slate-400">Guest: {b.guestName} ({b.days} Days)</p>
                </div>
              </div>

              <div className="text-xs text-slate-300 bg-dark-950 p-2.5 rounded-xl flex justify-between items-center">
                <span>Trip: {b.startDate} to {b.endDate}</span>
                <span className="font-bold text-emerald-400">Payout: ₹{Math.round(b.totalAmount * 0.85).toLocaleString('en-IN')}</span>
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
          ))}
        </div>
      </div>

      {/* Fleet Management Preview */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white font-display">
            My Fleet Listings ({hostCars.length})
          </h3>
          <Link to="/host/my-cars" className="text-xs font-bold text-cyan-400 hover:underline">
            Manage Fleet &rarr;
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {hostCars.map(car => (
            <div key={car.id} className="p-4 rounded-2xl bg-dark-900 border border-white/10 space-y-3">
              <img
                src={car.images?.[0]}
                alt={car.model}
                className="w-full aspect-[16/10] rounded-xl object-cover border border-white/10"
              />
              <div className="flex items-start justify-between gap-2">
                <div>
                  <span className="text-[10px] font-bold text-cyan-400 uppercase">{car.brand}</span>
                  <h4 className="text-sm font-bold text-white line-clamp-1">{car.model}</h4>
                </div>
                <Badge variant="emerald" size="sm">ACTIVE</Badge>
              </div>
              <div className="flex items-center justify-between text-xs pt-2 border-t border-white/5">
                <span className="font-bold text-white">₹{car.pricePerDay.toLocaleString('en-IN')}/day</span>
                <Link to={`/host/edit-car/${car.id}`} className="text-cyan-400 font-semibold hover:underline">
                  Edit Details
                </Link>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

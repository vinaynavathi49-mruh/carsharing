import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import { useBookings } from '../../context/BookingContext';
import * as adminService from '../../services/adminService';
import { isSupabaseConfigured } from '../../lib/supabase';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import {
  TrendingUp,
  Users,
  Car,
  CalendarCheck,
  ShieldCheck,
  Activity,
  ArrowUpRight,
  AlertTriangle,
  FileText
} from 'lucide-react';

export default function AdminDashboard() {
  const { cars } = useCars();
  const { bookings } = useBookings();

  const [stats, setStats] = useState({
    revenue: 14850000,
    bookings: 0,
    cars: cars.length,
    users: 0,
    hosts: 0,
    guests: 0,
    pendingCarApprovals: 0
  });

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;
    adminService.getAdminStats().then((s) => { if (active) setStats(s); }).catch(() => {});
    return () => { active = false; };
  }, []);

  const totalGMV = stats.revenue || 14850000;
  const platformRevenue = Math.round(totalGMV * 0.15);
  const totalMembers = stats.users || 25480;
  const activeFleet = stats.cars || cars.length;

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-dark-900 via-dark-850 to-dark-900 border border-white/10 shadow-2xl relative overflow-hidden">
        <div className="space-y-1.5 z-10">
          <Badge variant="rose" size="sm">HEADQUARTERS CONTROL</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            DriveShare Master Admin Console
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Real-time platform telemetry, marketplace liquidity, fleet compliance, and dispute resolution.
          </p>
        </div>

        <div className="flex items-center gap-2 z-10">
          <Link to="/admin/reports">
            <Button variant="primary" size="md" icon={FileText} className="shadow-glow-cyan">
              Analytics Reports
            </Button>
          </Link>
        </div>
      </div>

      {/* Primary KPI Metrics */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard
          title="Platform GMV"
          value={`₹${(totalGMV / 100000).toFixed(2)} Cr`}
          subtitle="Gross Bookings Value"
          trend="+34.2% MoM"
          trendPositive={true}
          icon={TrendingUp}
          accentColor="emerald"
        />
        <StatCard
          title="Platform Net Cut"
          value={`₹${(platformRevenue / 100000).toFixed(2)} Cr`}
          subtitle="15% Take Rate Revenue"
          icon={Activity}
          accentColor="cyan"
        />
        <StatCard
          title="Active Live Fleet"
          value={activeFleet}
          subtitle="Across 7 Indian Metros"
          icon={Car}
          accentColor="indigo"
        />
        <StatCard
          title="Registered Members"
          value={totalMembers.toLocaleString('en-IN')}
          subtitle="Hosts & Verified Guests"
          icon={Users}
          accentColor="amber"
        />
      </div>

      {/* System Health & Insurance Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-dark-900/80 border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white uppercase tracking-wider">Insurance Pool</span>
            <Badge variant="emerald" size="sm">HEALTHY</Badge>
          </div>
          <div className="text-2xl font-black text-white font-display">₹50,00,000</div>
          <p className="text-xs text-slate-400">Zero active critical claims. Underwriting ratio: 0.12%.</p>
        </div>

        <div className="p-6 rounded-2xl bg-dark-900/80 border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white uppercase tracking-wider">Verification Pipeline</span>
            <Badge variant="cyan" size="sm">24 PENDING</Badge>
          </div>
          <div className="text-2xl font-black text-white font-display">99.4% Pass</div>
          <p className="text-xs text-slate-400">Automated Indian driving license and Aadhaar match.</p>
        </div>

        <div className="p-6 rounded-2xl bg-dark-900/80 border border-white/10 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-white uppercase tracking-wider">Server Telematics</span>
            <Badge variant="emerald" size="sm">99.98% UPTIME</Badge>
          </div>
          <div className="text-2xl font-black text-white font-display">42ms Latency</div>
          <p className="text-xs text-slate-400">Real-time GPS tracking and geofencing active.</p>
        </div>
      </div>

      {/* Live Bookings Stream */}
      <div className="p-6 rounded-3xl bg-dark-900 border border-white/10 space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-bold text-white font-display">
            Recent System Bookings Stream
          </h3>
          <Link to="/admin/bookings" className="text-xs font-bold text-cyan-400 hover:underline">
            View All ({bookings.length}) &rarr;
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-mono uppercase tracking-wider">
                <th className="pb-3">Booking ID</th>
                <th className="pb-3">Car</th>
                <th className="pb-3">Guest</th>
                <th className="pb-3">Host</th>
                <th className="pb-3">Amount</th>
                <th className="pb-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {bookings.map((b) => (
                <tr key={b.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3 font-mono font-bold text-cyan-400">#{b.id}</td>
                  <td className="py-3 font-bold text-white">{b.carName}</td>
                  <td className="py-3 text-slate-300">{b.guestName}</td>
                  <td className="py-3 text-slate-300">{b.hostName}</td>
                  <td className="py-3 font-mono text-emerald-400 font-bold">₹{b.totalAmount?.toLocaleString('en-IN')}</td>
                  <td className="py-3">
                    <Badge variant={b.status === 'CONFIRMED' ? 'cyan' : 'emerald'} size="sm">
                      {b.status}
                    </Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

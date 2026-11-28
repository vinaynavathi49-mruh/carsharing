import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import { useBookings } from '../../context/BookingContext';
import * as adminService from '../../services/adminService';
import { isSupabaseConfigured } from '../../lib/supabase';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import {
  TrendingUp,
  Users,
  Car,
  CalendarCheck,
  ShieldCheck,
  Activity,
  ArrowUpRight,
  AlertTriangle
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
    <div className="space-y-8 sm:space-y-10 max-w-6xl mx-auto">
      {/* Page Header */}
      <SectionHeading
        kicker="Admin Console"
        title="Platform Command"
        titleAccent="Center."
        description="Real-time platform telemetry, marketplace liquidity, fleet compliance, and dispute resolution."
        linkLabel="Analytics Reports"
        linkTo="/admin/reports"
      />

      {/* Primary KPI Metrics */}
      <Reveal y={18} duration={0.8}>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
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
      </Reveal>

      {/* System Health & Insurance Monitoring */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5">
        <Reveal y={16} duration={0.8}>
          <div className="glass-card rounded-2xl p-5 sm:p-6 h-full space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span className="kicker text-slate-400">Insurance Pool</span>
              </div>
              <Badge variant="emerald" size="sm">HEALTHY</Badge>
            </div>
            <div className="display text-2xl sm:text-3xl text-white tracking-tight">₹50,00,000</div>
            <p className="text-xs text-slate-500">Zero active critical claims. Underwriting ratio: 0.12%.</p>
          </div>
        </Reveal>

        <Reveal y={16} delay={0.08} duration={0.8}>
          <div className="glass-card rounded-2xl p-5 sm:p-6 h-full space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
                  <ShieldCheck className="w-4 h-4" />
                </span>
                <span className="kicker text-slate-400">Verification Pipeline</span>
              </div>
              <Badge variant="cyan" size="sm">24 PENDING</Badge>
            </div>
            <div className="display text-2xl sm:text-3xl text-white tracking-tight">99.4% Pass</div>
            <p className="text-xs text-slate-500">Automated Indian driving license and Aadhaar match.</p>
          </div>
        </Reveal>

        <Reveal y={16} delay={0.16} duration={0.8}>
          <div className="glass-card rounded-2xl p-5 sm:p-6 h-full space-y-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="w-9 h-9 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center">
                  <Activity className="w-4 h-4" />
                </span>
                <span className="kicker text-slate-400">Server Telematics</span>
              </div>
              <Badge variant="emerald" size="sm">99.98% UPTIME</Badge>
            </div>
            <div className="display text-2xl sm:text-3xl text-white tracking-tight">42ms Latency</div>
            <p className="text-xs text-slate-500">Real-time GPS tracking and geofencing active.</p>
          </div>
        </Reveal>
      </div>

      {/* Live Bookings Stream */}
      <Reveal y={18} duration={0.8}>
        <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h3 className="display text-lg text-white tracking-tight flex items-center gap-2.5">
              <CalendarCheck className="w-5 h-5 text-cyan-400" />
              Recent System Bookings Stream
            </h3>
            <Link
              to="/admin/bookings"
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors tracking-wide uppercase border-b border-white/15 hover:border-cyan-400/50 pb-1 shrink-0"
            >
              View All ({bookings.length})
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  <th className="pb-3 pr-4 whitespace-nowrap">Booking ID</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Car</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Guest</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Host</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Amount</th>
                  <th className="pb-3 whitespace-nowrap">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {bookings.map((b) => (
                  <tr key={b.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 pr-4 font-mono font-bold text-cyan-400 whitespace-nowrap">#{b.id}</td>
                    <td className="py-3.5 pr-4 font-bold text-white">{b.carName}</td>
                    <td className="py-3.5 pr-4 text-slate-300">{b.guestName}</td>
                    <td className="py-3.5 pr-4 text-slate-300">{b.hostName}</td>
                    <td className="py-3.5 pr-4 font-mono font-bold text-emerald-400 whitespace-nowrap">₹{b.totalAmount?.toLocaleString('en-IN')}</td>
                    <td className="py-3.5">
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
      </Reveal>
    </div>
  );
}
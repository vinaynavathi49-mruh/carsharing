import React from 'react';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import { TrendingUp, DollarSign, CreditCard, ArrowUpRight, Calendar, Download, ShieldCheck } from 'lucide-react';

export default function Earnings() {
  const { currentUser } = useAuth();

  const monthlyBreakdown = [
    { month: 'August 2026', trips: 18, gmv: 285000, payout: 242250, status: 'Processing' },
    { month: 'July 2026', trips: 22, gmv: 340000, payout: 289000, status: 'Paid' },
    { month: 'June 2026', trips: 16, gmv: 245000, payout: 208250, status: 'Paid' },
    { month: 'May 2026', trips: 14, gmv: 198000, payout: 168300, status: 'Paid' }
  ];

  return (
    <div className="space-y-10 max-w-5xl mx-auto pb-16">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <SectionHeading
          kicker="Revenue Center"
          title="Earnings & Financial Telemetry"
          description="Transparent weekly payouts, banking configurations, and tax statements."
          className="flex-1"
        />
        <Reveal delay={0.1}>
          <Button
            variant="outline"
            size="md"
            icon={Download}
            onClick={() => alert("Downloading yearly statement CSV")}
            className="shrink-0"
          >
            Export 2026 Statement
          </Button>
        </Reveal>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
        <Reveal delay={0.05}>
          <StatCard
            title="All-Time Host Revenue"
            value="₹8,42,500"
            subtitle="Net deposited in bank"
            trend="+22% YOY"
            trendPositive={true}
            icon={TrendingUp}
            accentColor="emerald"
          />
        </Reveal>
        <Reveal delay={0.1}>
          <StatCard
            title="Pending Next Payout"
            value="₹64,200"
            subtitle="Scheduled for Tuesday"
            icon={DollarSign}
            accentColor="cyan"
          />
        </Reveal>
        <Reveal delay={0.15}>
          <StatCard
            title="Registered Payout Account"
            value="HDFC Bank"
            subtitle="•••• 8841 (Verified)"
            icon={CreditCard}
            accentColor="indigo"
          />
        </Reveal>
      </div>

      <Reveal>
        <div className="relative overflow-hidden rounded-3xl glass-card p-7 sm:p-10 shadow-card">
          <span className="display absolute -top-4 right-6 text-7xl sm:text-8xl font-black text-white/[0.04] select-none pointer-events-none">₹</span>
          <span className="kicker text-emerald-400 block mb-3">Net Host Earnings</span>
          <div className="display text-4xl sm:text-6xl text-white tracking-tight">₹8,42,500</div>
          <div className="mt-4 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs">
            <span className="inline-flex items-center gap-1 font-bold text-emerald-400">
              <ArrowUpRight className="w-3.5 h-3.5" /> +22% YOY
            </span>
            <span className="text-slate-400">Net deposited straight to your bank account</span>
          </div>

          <div className="mt-8 pt-6 border-t border-white/[0.07] grid grid-cols-1 sm:grid-cols-3 gap-5">
            {[
              { icon: Calendar, label: 'Next Payout', value: '₹64,200', sub: 'Scheduled for Tuesday', tone: 'text-cyan-400' },
              { icon: ShieldCheck, label: 'Payout Account', value: 'HDFC Bank •••• 8841', sub: 'Verified · Bank Transfer', tone: 'text-indigo-400' },
              { icon: TrendingUp, label: 'Latest Month', value: `₹${monthlyBreakdown[0].payout.toLocaleString('en-IN')}`, sub: `${monthlyBreakdown[0].month} · ${monthlyBreakdown[0].status}`, tone: 'text-emerald-400' },
            ].map((s) => (
              <div key={s.label} className="flex items-center gap-3.5">
                <span className={`w-10 h-10 rounded-xl border border-white/10 bg-dark-950/60 flex items-center justify-center shrink-0 ${s.tone}`}>
                  <s.icon className="w-5 h-5" />
                </span>
                <div className="min-w-0">
                  <span className="kicker text-slate-500 block mb-1">{s.label}</span>
                  <span className="display text-base text-white">{s.value}</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{s.sub}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </Reveal>

      <Reveal>
        <div className="rounded-3xl glass-panel p-6 sm:p-8 space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <span className="kicker text-cyan-400 block mb-1.5">Payout Schedule</span>
              <h3 className="display text-xl sm:text-2xl text-white tracking-tight">Monthly Payout History</h3>
            </div>
            <Badge variant="emerald" size="sm">{monthlyBreakdown.length} Statements</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 kicker text-slate-500">
                  <th className="pb-3 font-semibold">Month</th>
                  <th className="pb-3 font-semibold">Completed Trips</th>
                  <th className="pb-3 font-semibold">Gross Booking Value</th>
                  <th className="pb-3 font-semibold">Net Payout (85%)</th>
                  <th className="pb-3 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {monthlyBreakdown.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-4 font-bold text-white">{row.month}</td>
                    <td className="py-4 text-slate-300">{row.trips} Trips</td>
                    <td className="py-4 font-mono text-slate-300">₹{row.gmv.toLocaleString('en-IN')}</td>
                    <td className="py-4 font-mono font-bold text-emerald-400">₹{row.payout.toLocaleString('en-IN')}</td>
                    <td className="py-4">
                      <Badge variant={row.status === 'Paid' ? 'emerald' : 'amber'} size="sm">
                        {row.status}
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
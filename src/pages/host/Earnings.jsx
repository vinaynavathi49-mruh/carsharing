import React from 'react';
import { useAuth } from '../../context/AuthContext';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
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
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="emerald" size="sm" className="mb-1.5">REVENUE & PAYOUTS</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Earnings & Financial Telemetry
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Transparent weekly payouts, banking configurations, and tax statements.
          </p>
        </div>

        <button
          onClick={() => alert("Downloading yearly statement CSV")}
          className="p-2.5 rounded-xl bg-dark-900 border border-white/10 text-xs font-bold text-white hover:border-cyan-500/40 flex items-center gap-2"
        >
          <Download className="w-4 h-4 text-cyan-400" />
          <span>Export 2026 Statement</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="All-Time Host Revenue"
          value="₹8,42,500"
          subtitle="Net deposited in bank"
          trend="+22% YOY"
          trendPositive={true}
          icon={TrendingUp}
          accentColor="emerald"
        />
        <StatCard
          title="Pending Next Payout"
          value="₹64,200"
          subtitle="Scheduled for Tuesday"
          icon={DollarSign}
          accentColor="cyan"
        />
        <StatCard
          title="Registered Payout Account"
          value="HDFC Bank"
          subtitle="•••• 8841 (Verified)"
          icon={CreditCard}
          accentColor="indigo"
        />
      </div>

      {/* Monthly Statement Breakdown Table */}
      <div className="p-6 rounded-3xl bg-dark-900 border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white font-display">
          Monthly Payout History
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-mono uppercase tracking-wider">
                <th className="pb-3 font-semibold">Month</th>
                <th className="pb-3 font-semibold">Completed Trips</th>
                <th className="pb-3 font-semibold">Gross Booking Value</th>
                <th className="pb-3 font-semibold">Net Payout (85%)</th>
                <th className="pb-3 font-semibold">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {monthlyBreakdown.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5 font-bold text-white">{row.month}</td>
                  <td className="py-3.5 text-slate-300">{row.trips} Trips</td>
                  <td className="py-3.5 font-mono text-slate-300">₹{row.gmv.toLocaleString('en-IN')}</td>
                  <td className="py-3.5 font-mono font-bold text-emerald-400">₹{row.payout.toLocaleString('en-IN')}</td>
                  <td className="py-3.5">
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
    </div>
  );
}

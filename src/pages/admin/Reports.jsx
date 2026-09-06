import React from 'react';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import { BarChart3, TrendingUp, DollarSign, MapPin, Download, ShieldCheck } from 'lucide-react';

export default function Reports() {
  const cityDistribution = [
    { city: 'Bengaluru', share: '32%', revenue: '₹47.5 Lakh', trips: 1420 },
    { city: 'Mumbai', share: '24%', revenue: '₹35.6 Lakh', trips: 980 },
    { city: 'Delhi NCR', share: '18%', revenue: '₹26.7 Lakh', trips: 750 },
    { city: 'Goa', share: '14%', revenue: '₹20.8 Lakh', trips: 890 },
    { city: 'Hyderabad', share: '12%', revenue: '₹17.8 Lakh', trips: 510 }
  ];

  return (
    <div className="space-y-8 max-w-5xl mx-auto pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="rose" size="sm" className="mb-1.5">ANALYTICS & BI</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Platform Financial & Market Reports
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Marketplace gross merchandise value, metro regional breakdown, and insurance performance.
          </p>
        </div>

        <button
          onClick={() => alert("Exporting full BI Report PDF")}
          className="p-2.5 rounded-xl bg-dark-900 border border-white/10 text-xs font-bold text-white hover:border-cyan-500/40 flex items-center gap-2"
        >
          <Download className="w-4 h-4 text-cyan-400" />
          <span>Export Analytics PDF</span>
        </button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <StatCard
          title="YTD Gross Volume (GMV)"
          value="₹1.48 Cr"
          subtitle="Cumulative bookings"
          trend="+41% YOY"
          trendPositive={true}
          icon={TrendingUp}
          accentColor="emerald"
        />
        <StatCard
          title="Net Take-Rate Margin"
          value="15.0%"
          subtitle="Average platform fee"
          icon={DollarSign}
          accentColor="cyan"
        />
        <StatCard
          title="Insurance Loss Ratio"
          value="0.14%"
          subtitle="Exceptional risk posture"
          icon={ShieldCheck}
          accentColor="indigo"
        />
      </div>

      {/* Regional Metro Performance */}
      <div className="p-6 rounded-3xl bg-dark-900 border border-white/10 space-y-4">
        <h3 className="text-base font-bold text-white font-display">
          Metro Regional Demand Breakdown
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-mono uppercase tracking-wider">
                <th className="pb-3">Metro Hub</th>
                <th className="pb-3">Fleet Demand Share</th>
                <th className="pb-3">Gross Volume</th>
                <th className="pb-3">Completed Trips</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {cityDistribution.map((row, idx) => (
                <tr key={idx} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5 font-bold text-white flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    {row.city}
                  </td>
                  <td className="py-3.5 font-mono text-cyan-300 font-bold">{row.share}</td>
                  <td className="py-3.5 font-mono text-emerald-400 font-bold">{row.revenue}</td>
                  <td className="py-3.5 text-slate-300">{row.trips} Trips</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import StatCard from '../../components/common/StatCard';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Reveal from '../../components/motion/Reveal';
import { Kicker } from '../../components/common/SectionHeading';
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
    <div className="space-y-8 sm:space-y-10 max-w-6xl mx-auto pb-12">
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8">
        <div className="max-w-xl">
          <Kicker className="mb-3 block">Analytics & BI</Kicker>
          <h1 className="display text-3xl sm:text-4xl lg:text-5xl text-white tracking-tight leading-[1.05]">
            Platform Financial & Market Reports
          </h1>
          <p className="text-sm text-slate-400 mt-4 leading-relaxed">
            Marketplace gross merchandise value, metro regional breakdown, and insurance performance.
          </p>
        </div>

        <Button
          variant="outline"
          size="md"
          icon={Download}
          onClick={() => alert("Exporting full BI Report PDF")}
          className="shrink-0"
        >
          Export Analytics PDF
        </Button>
      </div>

      {/* KPI Metrics */}
      <Reveal y={18} duration={0.8}>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5">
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
      </Reveal>

      {/* Regional Metro Performance */}
      <Reveal y={18} duration={0.8}>
        <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="display text-lg text-white tracking-tight flex items-center gap-2.5">
              <BarChart3 className="w-5 h-5 text-cyan-400" />
              Metro Regional Demand Breakdown
            </h3>
            <Badge variant="cyan" size="sm" dot>5 CITIES</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  <th className="pb-3 pr-4 whitespace-nowrap">Metro Hub</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Fleet Demand Share</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Gross Volume</th>
                  <th className="pb-3 whitespace-nowrap">Completed Trips</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {cityDistribution.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 pr-4 font-bold text-white flex items-center gap-1.5">
                      <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                      {row.city}
                    </td>
                    <td className="py-3.5 pr-4 font-mono font-bold text-cyan-300">{row.share}</td>
                    <td className="py-3.5 pr-4 font-mono font-bold text-emerald-400">{row.revenue}</td>
                    <td className="py-3.5 text-slate-300 whitespace-nowrap">{row.trips} Trips</td>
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
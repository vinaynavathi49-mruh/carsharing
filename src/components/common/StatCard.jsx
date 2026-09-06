import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function StatCard({
  title,
  value,
  subtitle,
  trend,
  trendPositive = true,
  icon: Icon,
  accentColor = 'cyan', // cyan, indigo, emerald, amber
  className = ''
}) {
  const accentGradients = {
    cyan: 'from-cyan-500/20 to-cyan-500/5 text-cyan-400 border-cyan-500/20',
    indigo: 'from-indigo-500/20 to-indigo-500/5 text-indigo-400 border-indigo-500/20',
    emerald: 'from-emerald-500/20 to-emerald-500/5 text-emerald-400 border-emerald-500/20',
    amber: 'from-amber-500/20 to-amber-500/5 text-amber-400 border-amber-500/20',
  };

  return (
    <div className={`p-5 rounded-2xl bg-dark-900/80 border border-white/10 backdrop-blur-xl shadow-lg relative overflow-hidden group hover:border-white/20 transition-all ${className}`}>
      {/* Top row */}
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold text-slate-400 tracking-wider uppercase">
          {title}
        </span>
        {Icon && (
          <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${accentGradients[accentColor] || accentGradients.cyan} border flex items-center justify-center`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      {/* Main Value */}
      <div className="mt-3 flex items-baseline gap-2">
        <h3 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight font-display">
          {value}
        </h3>
      </div>

      {/* Footer Trend & Subtitle */}
      {(trend || subtitle) && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {trend && (
            <span className={`inline-flex items-center font-semibold ${trendPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
              {trendPositive ? <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
              {trend}
            </span>
          )}
          {subtitle && (
            <span className="text-slate-400 truncate">
              {subtitle}
            </span>
          )}
        </div>
      )}
    </div>
  );
}

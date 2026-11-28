import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function StatCard({
  title,
  value,
  subtitle,
  trend,
  trendPositive = true,
  icon: Icon,
  accentColor = 'cyan', // cyan, indigo, emerald, amber, rose
  className = ''
}) {
  const accentStyles = {
    cyan: 'text-cyan-300 border-cyan-500/25 bg-cyan-500/[0.07]',
    indigo: 'text-indigo-300 border-indigo-500/25 bg-indigo-500/[0.07]',
    emerald: 'text-emerald-300 border-emerald-500/25 bg-emerald-500/[0.07]',
    amber: 'text-amber-300 border-amber-500/25 bg-amber-500/[0.07]',
    rose: 'text-rose-300 border-rose-500/25 bg-rose-500/[0.07]',
  };

  return (
    <div className={`relative p-6 rounded-2xl glass-panel overflow-hidden group transition-all duration-500 hover:border-cyan-500/25 hover:shadow-card-hover ${className}`}>
      {/* ghost index */}
      <span className="display absolute -top-3 right-4 text-6xl font-black text-white/[0.04] group-hover:text-cyan-500/10 transition-colors duration-500 select-none" aria-hidden="true">
        {title.charAt(0)}
      </span>

      <div className="flex items-center justify-between">
        <span className="kicker text-slate-500">{title}</span>
        {Icon && (
          <div className={`w-11 h-11 rounded-full border flex items-center justify-center transition-transform duration-500 group-hover:scale-110 ${accentStyles[accentColor] || accentStyles.cyan}`}>
            <Icon className="w-5 h-5" />
          </div>
        )}
      </div>

      <div className="mt-4">
        <h3 className="display text-3xl sm:text-4xl text-white tracking-tight">
          {value}
        </h3>
      </div>

      {(trend || subtitle) && (
        <div className="mt-3 flex items-center gap-2 text-xs">
          {trend && (
            <span className={`inline-flex items-center font-semibold ${trendPositive ? 'text-emerald-400' : 'text-rose-400'}`}>
              {trendPositive ? <ArrowUpRight className="w-3.5 h-3.5 mr-0.5" /> : <ArrowDownRight className="w-3.5 h-3.5 mr-0.5" />}
              {trend}
            </span>
          )}
          {subtitle && (
            <span className="text-slate-500 truncate">{subtitle}</span>
          )}
        </div>
      )}
    </div>
  );
}
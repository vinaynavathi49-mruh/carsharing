import React from 'react';

export default function Badge({
  children,
  variant = 'cyan', // cyan, indigo, emerald, amber, rose, slate
  size = 'md', // sm, md
  className = '',
  dot = false
}) {
  const sizeStyles = {
    sm: 'text-[10px] px-2 py-[3px] font-semibold',
    md: 'text-[11px] px-2.5 py-1 font-bold',
  };

  const variantStyles = {
    cyan: 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/25',
    indigo: 'bg-indigo-500/10 text-indigo-300 border border-indigo-500/25',
    emerald: 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/25',
    amber: 'bg-amber-500/10 text-amber-300 border border-amber-500/25',
    rose: 'bg-rose-500/10 text-rose-300 border border-rose-500/25',
    slate: 'bg-slate-800/80 text-slate-300 border border-slate-700',
    superhost: 'bg-gradient-to-r from-amber-500/15 to-orange-500/15 text-amber-200 border border-amber-500/35'
  };

  const dotColors = {
    cyan: 'bg-cyan-400',
    indigo: 'bg-indigo-400',
    emerald: 'bg-emerald-400',
    amber: 'bg-amber-400',
    rose: 'bg-rose-400',
    slate: 'bg-slate-400',
    superhost: 'bg-amber-400'
  };

  return (
    <span className={`inline-flex items-center gap-1.5 rounded-full tracking-[0.14em] uppercase ${sizeStyles[size]} ${variantStyles[variant] || variantStyles.cyan} ${className}`}>
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant] || 'bg-cyan-400'} animate-pulse`} />
      )}
      {children}
    </span>
  );
}
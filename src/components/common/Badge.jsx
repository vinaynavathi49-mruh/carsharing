import React from 'react';

export default function Badge({
  children,
  variant = 'cyan', // cyan, indigo, emerald, amber, rose, slate
  size = 'md', // sm, md
  className = '',
  dot = false
}) {
  const sizeStyles = {
    sm: 'text-[10px] px-2 py-0.5 font-medium',
    md: 'text-xs px-2.5 py-1 font-semibold',
  };

  const variantStyles = {
    cyan: 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/30',
    indigo: 'bg-indigo-500/10 text-indigo-400 border border-indigo-500/30',
    emerald: 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/30',
    amber: 'bg-amber-500/10 text-amber-400 border border-amber-500/30',
    rose: 'bg-rose-500/10 text-rose-400 border border-rose-500/30',
    slate: 'bg-slate-800/80 text-slate-300 border border-slate-700',
    superhost: 'bg-gradient-to-r from-amber-500/20 to-orange-500/20 text-amber-300 border border-amber-500/40 font-bold'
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
    <span className={`inline-flex items-center gap-1.5 rounded-full tracking-wide uppercase ${sizeStyles[size]} ${variantStyles[variant] || variantStyles.cyan} ${className}`}>
      {dot && (
        <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant] || 'bg-cyan-400'} animate-pulse`} />
      )}
      {children}
    </span>
  );
}

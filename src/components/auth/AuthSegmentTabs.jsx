import React from 'react';
import { motion } from 'framer-motion';

export default function AuthSegmentTabs({ options, value, label }) {
  const index = options.findIndex((o) => o.value === value);

  return (
    <div>
      {label && (
        <div className="flex items-center justify-between mb-3">
          <span className="kicker text-slate-400 text-[10px] uppercase tracking-[0.22em]">{label}</span>
        </div>
      )}
      <div className="relative grid rounded-2xl bg-zinc-900/80 border border-zinc-800 p-1" style={{ gridTemplateColumns: `repeat(${options.length}, minmax(0, 1fr))` }}>
        {/* sliding active pill */}
        {index >= 0 && (
          <motion.div
            layoutId="auth-role-pill"
            className="absolute inset-y-1 rounded-xl border border-amber-500/50 bg-amber-400/10 shadow-[0_0_18px_-4px_rgba(245,158,11,0.6)]"
            style={{ width: `calc((100% - 0.5rem) / ${options.length})` }}
            animate={{ x: `calc(${index} * (100% + 0.25rem) / ${options.length})` }}
            transition={{ type: 'spring', stiffness: 400, damping: 32 }}
          />
        )}
        {options.map((o) => {
          const active = o.value === value;
          const Icon = o.icon;
          return (
            <button
              key={o.value}
              type="button"
              onClick={o.onClick}
              className={`relative z-10 flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl text-xs font-bold uppercase tracking-wide transition-colors duration-200 ${
                active ? 'text-amber-50' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {Icon && <Icon className={`w-3.5 h-3.5 ${active ? 'text-amber-400' : 'text-slate-500'}`} />}
              <span>{o.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
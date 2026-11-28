import React from 'react';
import { motion } from 'framer-motion';

export default function AuthButton({
  children,
  loading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'right',
  className = '',
  ...props
}) {
  const isDisabled = loading || disabled;
  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={`group relative w-full overflow-hidden rounded-xl bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-black font-semibold py-3 px-6 text-sm uppercase tracking-[0.14em] shadow-lg shadow-amber-500/10 transition-all duration-300 hover:shadow-amber-500/20 disabled:opacity-60 disabled:cursor-not-allowed active:scale-[0.98] flex items-center justify-center gap-2.5 ${className}`}
      disabled={isDisabled}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 rounded-full border-2 border-slate-950 border-t-transparent animate-spin" />
      ) : Icon && iconPosition === 'left' ? (
        <Icon className="w-4 h-4" />
      ) : null}
      <span className="relative z-10">{children}</span>
      {!loading && Icon && iconPosition === 'right' && <Icon className="w-4 h-4 relative z-10" />}
    </motion.button>
  );
}
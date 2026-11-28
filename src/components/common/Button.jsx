import React from 'react';
import { motion } from 'framer-motion';

export default function Button({
  children,
  variant = 'primary', // primary, secondary, outline, ghost, danger, success
  size = 'md', // sm, md, lg
  className = '',
  loading = false,
  disabled = false,
  icon: Icon,
  iconPosition = 'left',
  onClick,
  type = 'button',
  ...props
}) {
  const baseStyles =
    'relative inline-flex items-center justify-center rounded-full font-bold uppercase tracking-wider transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-offset-slate-50 dark:focus:ring-offset-dark-950 disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none active:scale-[0.98] select-none';

  const sizeStyles = {
    sm: 'text-[11px] px-4 py-2 gap-1.5',
    md: 'text-xs px-6 py-2.5 gap-2',
    lg: 'text-sm px-8 py-3.5 gap-2.5',
  };

  const variantStyles = {
    primary: 'bg-cyan-500 text-dark-950 hover:bg-cyan-400 shadow-glow-cyan focus:ring-cyan-500',
    secondary: 'bg-neutral-200 dark:bg-dark-800 text-neutral-800 dark:text-slate-100 hover:bg-neutral-300 dark:hover:bg-dark-700 border border-neutral-300 dark:border-white/10 shadow-glass focus:ring-slate-400',
    outline: 'border border-cyan-600/40 dark:border-cyan-500/40 text-cyan-600 dark:text-cyan-400 hover:bg-cyan-500/10 hover:border-cyan-500 hover:text-cyan-500 focus:ring-cyan-500',
    ghost: 'text-neutral-600 dark:text-slate-300 hover:text-neutral-900 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 focus:ring-slate-400',
    danger: 'bg-rose-600 text-white hover:bg-rose-500 shadow-lg shadow-rose-950/40 focus:ring-rose-500',
    success: 'bg-emerald-600 text-white hover:bg-emerald-500 shadow-lg shadow-emerald-950/40 focus:ring-emerald-500',
    glass: 'bg-white/10 hover:bg-white/15 text-white backdrop-blur-md border border-white/15 focus:ring-white/20'
  };

  return (
    <motion.button
      whileHover={{ scale: disabled || loading ? 1 : 1.02 }}
      whileTap={{ scale: disabled || loading ? 1 : 0.98 }}
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      className={`${baseStyles} ${sizeStyles[size]} ${variantStyles[variant]} ${className}`}
      {...props}
    >
      {loading ? (
        <span className="w-4 h-4 rounded-full border-2 border-current border-t-transparent animate-spin" />
      ) : Icon && iconPosition === 'left' ? (
        <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />
      ) : null}

      <span>{children}</span>

      {!loading && Icon && iconPosition === 'right' && (
        <Icon className={size === 'sm' ? 'w-3.5 h-3.5' : size === 'lg' ? 'w-5 h-5' : 'w-4 h-4'} />
      )}
    </motion.button>
  );
}
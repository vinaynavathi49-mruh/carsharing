import React from 'react';
import { motion } from 'framer-motion';

export default function GlassCard({
  children,
  className = '',
  hoverEffect = true,
  onClick,
  ...props
}) {
  return (
    <div
      onClick={onClick}
      className={`rounded-2xl border border-white/10 bg-dark-900/70 backdrop-blur-xl p-6 transition-all duration-300 ${
        hoverEffect ? 'hover:border-cyan-500/30 hover:shadow-glow-cyan hover:-translate-y-1' : ''
      } ${onClick ? 'cursor-pointer' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  );
}

import React from 'react';
import { motion } from 'framer-motion';

export default function HeroCursor({ active, x, y }) {
  return (
    <motion.div
      aria-hidden="true"
      className="hidden lg:block fixed top-0 left-0 z-[70] pointer-events-none"
      style={{ x, y }}
    >
      <motion.div
        animate={{ opacity: active ? 1 : 0, scale: active ? 1 : 0.55 }}
        transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="flex items-center justify-center w-24 h-24 -ml-12 -mt-12 rounded-full border border-amber-400/60 bg-dark-950/30 backdrop-blur-sm"
      >
        <span className="kicker text-amber-400/90 whitespace-nowrap">View Car</span>
      </motion.div>
    </motion.div>
  );
}
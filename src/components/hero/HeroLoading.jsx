import React from 'react';
import { motion } from 'framer-motion';
import { Car } from 'lucide-react';
import { HERO_FLEET } from './heroFleet';

export default function HeroLoading() {
  return (
    <motion.div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-dark-950"
      exit={{ opacity: 0, scale: 1.03 }}
      transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="flex flex-col items-center gap-8">
        {/* STEP 1 — wordmark */}
        <div className="flex items-center gap-3">
          <motion.div
            initial={{ scale: 0.6, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ type: 'spring', stiffness: 260, damping: 20, delay: 0.15 }}
            className="w-10 h-10 rounded-xl bg-[#C8A96B] text-dark-950 flex items-center justify-center"
          >
            <Car className="w-5 h-5" strokeWidth={2.4} />
          </motion.div>
          <motion.span
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.25 }}
            className="display text-2xl font-black text-white tracking-tight"
          >
            DRIVESHARE
          </motion.span>
        </div>

        {/* STEP 2 — counter */}
        <motion.span
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45, duration: 0.4 }}
          className="kicker text-slate-600"
        >
          01 <span className="text-slate-700">/ {String(HERO_FLEET.length).padStart(2, '0')}</span>
        </motion.span>

        {/* STEP 3 — progress line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.55 }}
          className="w-44 h-px bg-white/10 overflow-hidden"
        >
          <motion.span
            className="block h-full bg-[#C8A96B]"
            initial={{ x: '-100%' }}
            animate={{ x: '0%' }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1], delay: 0.55 }}
          />
        </motion.div>
      </div>
    </motion.div>
  );
}
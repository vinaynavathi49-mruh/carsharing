import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, KeyRound } from 'lucide-react';

export default function HeroCTA({ delay = 2.4, reduced = false }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: reduced ? 0 : 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay: reduced ? 0 : delay }}
      className="mt-9 flex flex-wrap items-center gap-x-8 gap-y-4"
    >
      <Link to="/explore" className="group inline-flex items-end gap-3">
        <span className="text-xs font-bold uppercase tracking-[0.2em] text-[#F5F3EE] transition-colors duration-300 group-hover:text-amber-400">
          Explore Cars
        </span>
        <span className="relative flex items-center">
          <span className="block h-px w-11 bg-amber-400/70 transition-all duration-500 ease-smooth group-hover:w-16 group-hover:bg-amber-400" />
          <ArrowRight className="w-4 h-4 text-amber-400 -ml-2 transition-transform duration-500 ease-smooth group-hover:translate-x-1.5" />
        </span>
      </Link>

      <Link
        to="/become-host"
        className="group inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#77756F] transition-colors duration-300 hover:text-[#A8A6A0]"
      >
        <KeyRound className="w-3.5 h-3.5 text-[#77756F] transition-colors duration-300 group-hover:text-[#C8A96B]" />
        List Your Car
      </Link>
    </motion.div>
  );
}
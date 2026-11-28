import React from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Navbar from '../components/navigation/Navbar';

const EASE = [0.16, 1, 0.3, 1];

export default function AuthLayout() {
  const location = useLocation();

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-[#0A0A0C] text-slate-100 selection:bg-amber-500/30 selection:text-amber-100">
      {/* ── ambient amber/gold aura behind the card ────────── */}
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"
      />

      {/* floating minimal navbar */}
      <Navbar />

      {/* ── Centered auth card ───────────────────────────── */}
      <main className="relative z-10 flex min-h-screen items-center justify-center p-4 py-24">
        <div className="w-full max-w-md">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={location.pathname}
              className="relative overflow-hidden rounded-2xl bg-zinc-950/80 backdrop-blur-xl border border-amber-500/20 shadow-[0_0_50px_rgba(0,0,0,0.8)] p-8"
              initial={{ opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -14, scale: 0.98 }}
              transition={{ duration: 0.4, ease: EASE }}
            >
              {/* top amber hairline */}
              <div
                aria-hidden
                className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-amber-500/70 to-transparent pointer-events-none"
              />
              <Outlet />
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
}
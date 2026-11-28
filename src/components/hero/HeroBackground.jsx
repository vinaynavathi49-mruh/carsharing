import React from 'react';
import { motion, AnimatePresence, useTransform } from 'framer-motion';

export default function HeroBackground({ glowColor, parallaxX, parallaxY, reduced }) {
  // Very small, deliberate depth — background drifts with the pointer.
  const bgX = useTransform(parallaxX, (v) => (reduced ? 0 : v * 2));
  const bgY = useTransform(parallaxY, (v) => (reduced ? 0 : v * 2));

  return (
    <div className="absolute inset-0 z-0 overflow-hidden bg-dark-950">
      <motion.div className="absolute inset-0" style={{ x: bgX, y: bgY }}>
        {/* wash that never fully disappears */}
        <div
          className="absolute -top-[22%] -left-[16%] w-[70%] h-[70%] rounded-full"
          style={{
            background: 'radial-gradient(closest-side, rgba(240,181,73,0.12), rgba(240,181,73,0.03) 45%, transparent 72%)',
          }}
        />
        <div
          className="absolute -bottom-[26%] -right-[12%] w-[65%] h-[65%] rounded-full"
          style={{
            background: 'radial-gradient(closest-side, rgba(139,92,246,0.09), rgba(139,92,246,0.02) 48%, transparent 70%)',
          }}
        />

        {/* scene light — crossfades slowly when the vehicle changes */}
        <AnimatePresence mode="popLayout">
          <motion.div
            key={glowColor}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.6, ease: 'easeInOut' }}
            className="absolute top-[4%] right-[2%] w-[58%] h-[60%] rounded-full"
            style={{
              background: `radial-gradient(closest-side, ${glowColor}, transparent 70%)`,
            }}
          />
        </AnimatePresence>

        {/* slow atmospheric breathing */}
        {!reduced && (
          <motion.div
            className="absolute inset-0"
            animate={{ opacity: [0.75, 1, 0.75] }}
            transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          >
            <div
              className="absolute top-[10%] left-[30%] w-[45%] h-[50%] rounded-full"
              style={{
                background: 'radial-gradient(closest-side, rgba(255,245,220,0.05), transparent 70%)',
                filter: 'blur(60px)',
              }}
            />
          </motion.div>
        )}

        {/* one very slow light drift across the scene */}
        {!reduced && (
          <motion.div
            className="absolute inset-y-0 -inset-x-1/4 opacity-0"
            style={{
              background: 'linear-gradient(100deg, transparent 20%, rgba(255,255,255,0.03) 50%, transparent 80%)',
              transform: 'skewX(-16deg)',
            }}
            animate={{ x: ['-60%', '120%'], opacity: [0, 0.03, 0] }}
            transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut', delay: 4 }}
          />
        )}
      </motion.div>

      {/* vignette + fade into the next section */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: 'radial-gradient(120% 110% at 50% 40%, transparent 55%, rgba(8,8,11,0.62) 100%)',
        }}
      />
      <div className="absolute bottom-0 inset-x-0 h-48 bg-gradient-to-t from-dark-950 to-transparent pointer-events-none" />
    </div>
  );
}
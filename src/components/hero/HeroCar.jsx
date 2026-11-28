import React from 'react';
import { motion, AnimatePresence, useTransform } from 'framer-motion';

const easeScene = [0.22, 1, 0.36, 1];

export default function HeroCar({
  car,
  reduced,
  reveal,
  launching,
  parallaxX,
  parallaxY,
  onCursorEnter,
  onCursorLeave,
}) {
  const panX = useTransform(parallaxX, (v) => (reduced ? 0 : v * 4));
  const panY = useTransform(parallaxY, (v) => (reduced ? 0 : v * 3));

  const enter = reveal
    ? { clipPath: 'inset(0 0 100% 0)', scale: 0.985, opacity: 1 }
    : { clipPath: 'inset(0 0 0% 0)', scale: 0.985, opacity: 0 };

  const center = {
    clipPath: 'inset(0 0 0% 0)',
    scale: 1,
    opacity: 1,
    transition: { duration: reveal ? 1.6 : 2.6, ease: easeScene },
  };

  const exit = {
    opacity: 0,
    scale: 1.015,
    transition: { duration: 1.2, ease: easeScene },
  };

  return (
    <div
      className="relative w-full"
      onMouseEnter={onCursorEnter}
      onMouseLeave={onCursorLeave}
    >
      {/* counter-parallax — the car drifts 4–8px, nothing more */}
      <motion.div className="relative" style={{ x: panX, y: panY }}>
        {/* launching zoom into the detail page */}
        <motion.div
          className="relative"
          animate={launching ? { scale: 1.05, opacity: 0.85 } : { scale: 1, opacity: 1 }}
          transition={{ duration: 0.32, ease: 'easeIn' }}
        >
          {/* idle — barely-there breathing */}
          <motion.div
            className="relative"
            animate={reduced ? undefined : { y: [0, -5, 0], scale: [1, 1.008, 1] }}
            transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          >
            <AnimatePresence mode="popLayout" initial={true}>
              <motion.div
                key={car.id}
                initial={enter}
                animate={center}
                exit={exit}
                className="relative aspect-[16/10] sm:aspect-[16/9] lg:aspect-[16/10] rounded-[28px] overflow-hidden border border-white/[0.08] shadow-card transition-[filter,box-shadow] duration-700 ease-smooth group-hover:brightness-110"
              >
                <img
                  src={car.img}
                  alt={`${car.brand} ${car.model}`}
                  loading={reveal ? 'eager' : 'lazy'}
                  decoding="async"
                  draggable="false"
                  className="w-full h-full object-cover object-center select-none"
                />

                {/* cinematic grade — never blurs the car */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      'linear-gradient(120deg, rgba(8,8,11,0.5) 0%, rgba(8,8,11,0) 38%, rgba(8,8,11,0) 62%, rgba(8,8,11,0.45) 100%)',
                  }}
                />
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{ background: 'linear-gradient(to top, rgba(8,8,11,0.45) 0%, transparent 45%)' }}
                />

                <span className="kicker absolute top-4 left-5 text-slate-100/90 drop-shadow">
                  {car.brand}
                </span>
                <span className="display absolute top-3.5 right-5 text-xl font-black text-white/[0.85] leading-none">
                  {car.year}
                </span>
              </motion.div>
            </AnimatePresence>

            {/* soft floor light */}
            <motion.div
              className="relative mx-auto mt-2 h-8 w-3/4 rounded-[100%]"
              style={{
                background:
                  'radial-gradient(closest-side, rgba(240,181,73,0.12), transparent 70%)',
              }}
              animate={reduced ? undefined : { opacity: [0.5, 0.72, 0.5] }}
              transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
            />
          </motion.div>
        </motion.div>
      </motion.div>
    </div>
  );
}
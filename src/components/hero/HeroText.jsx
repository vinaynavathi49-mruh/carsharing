import React from 'react';
import { motion, useTransform } from 'framer-motion';
import { Star, Gauge, CalendarDays, Settings2 } from 'lucide-react';

const EASE_PRIMARY = [0.16, 1, 0.3, 1];

const fadeUp = {
  hidden: { opacity: 0, y: 15, filter: 'blur(6px)' },
  visible: (delay = 0) => ({
    opacity: 1,
    y: 0,
    filter: 'blur(0px)',
    transition: { duration: 0.7, ease: EASE_PRIMARY, delay },
  }),
};

export default function HeroText({ car, index, staggered, reduced, parallaxX }) {
  const words = car.line.toUpperCase().split(' ').map((w) => w.replace(/\.$/, ''));
  const textX = useTransform(parallaxX, (v) => (reduced ? 0 : v * -2));

  const delayBase = staggered ? 0.25 : 0.6;
  const container = {
    hidden: {},
    visible: (reducedLoad) => ({
      transition: {
        staggerChildren: reducedLoad ? 0 : 0.08,
        delayChildren: reducedLoad ? 0.05 : delayBase,
      },
    }),
  };
  const wordReveal = {
    hidden: { y: '115%' },
    visible: {
      y: '0%',
      transition: { duration: 1, ease: EASE_PRIMARY },
    },
  };

  const specs = [
    { icon: Settings2, label: car.transmission },
    { icon: Gauge, label: car.horsepower },
    { icon: CalendarDays, label: String(car.year) },
  ];

  const stars = Array.from({ length: 5 }, (_, i) => (
    <Star
      key={i}
      className={`w-3 h-3 ${
        i < Math.round(car.rating) ? 'text-amber-400 fill-amber-400' : 'text-slate-700'
      }`}
    />
  ));

  return (
    <motion.div
      style={{ x: textX }}
      className="flex flex-col gap-5 sm:gap-6 py-4"
      variants={container}
      initial={reduced ? { opacity: 1 } : 'hidden'}
      animate={reduced ? { opacity: 1 } : 'visible'}
      custom={reduced}
    >
      {/* Sub-header code */}
      <motion.span
        variants={fadeUp}
        custom={reduced ? 0 : 0}
        initial={reduced ? { opacity: 1 } : 'hidden'}
        animate={reduced ? { opacity: 1 } : 'visible'}
        className="flex items-center gap-3"
      >
        <span className="w-12 h-px bg-amber-500/80" />
        <span className="font-mono text-xs font-bold uppercase tracking-[0.25em] text-amber-500">
          [ 0{index + 1} // {car.brand.toUpperCase()} {car.model.toUpperCase()} ]
        </span>
      </motion.span>

      {/* Headline — kinetic word reveal, metallic + amber accent */}
      <motion.h1
        aria-label={car.line}
        className="font-sans font-black uppercase tracking-tight text-6xl lg:text-7xl leading-[0.95]"
      >
        {words.map((word, i) => {
          const isAccent = i === words.length - 1;
          return (
            <span key={`${word}-${i}`} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
              <motion.span
                variants={wordReveal}
                custom={reduced}
                className={`block will-change-transform ${
                  isAccent
                    ? 'bg-clip-text text-transparent bg-gradient-to-r from-amber-400 via-amber-500 to-amber-600 drop-shadow-[0_0_28px_rgba(240,181,73,0.5)]'
                    : 'bg-clip-text text-transparent bg-gradient-to-r from-white via-neutral-200 to-amber-500/80'
                }`}
              >
                {word}
                {isAccent && <span className="text-amber-400">.</span>}
              </motion.span>
            </span>
          );
        })}
      </motion.h1>

      {/* Description */}
      <motion.p
        variants={fadeUp}
        custom={reduced ? 0 : staggered ? 1.3 : 1.7}
        initial={reduced ? { opacity: 1 } : 'hidden'}
        animate={reduced ? { opacity: 1 } : 'visible'}
        className="max-w-md text-sm sm:text-base font-medium text-slate-400 leading-relaxed"
      >
        {car.shot},{' '}
        <span className="text-white">{car.category.toLowerCase()}</span> pedigree —{' '}
        {car.horsepower}, {car.year}, ready when you are in{' '}
        <span className="text-white">{car.city}</span>.
      </motion.p>

      {/* Specs pill badges */}
      <motion.div
        variants={fadeUp}
        custom={reduced ? 0 : staggered ? 1.5 : 1.95}
        initial={reduced ? { opacity: 1 } : 'hidden'}
        animate={reduced ? { opacity: 1 } : 'visible'}
        className="flex flex-wrap items-center gap-2.5"
      >
        {specs.map(({ icon: Icon, label }) => (
          <span
            key={label}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3.5 py-1.5 font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-slate-200"
          >
            <Icon className="w-3.5 h-3.5 text-amber-400" />
            {label}
          </span>
        ))}
      </motion.div>

      {/* Price + rating */}
      <motion.div
        variants={fadeUp}
        custom={reduced ? 0 : staggered ? 1.7 : 2.2}
        initial={reduced ? { opacity: 1 } : 'hidden'}
        animate={reduced ? { opacity: 1 } : 'visible'}
        className="flex flex-wrap items-center gap-x-8 gap-y-3"
      >
        <span className="flex items-baseline gap-2">
          <span className="font-sans text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
            ₹{car.pricePerDay.toLocaleString('en-IN')}
          </span>
          <span className="font-mono text-[11px] font-bold uppercase tracking-[0.2em] text-amber-400">
            / Day
          </span>
        </span>
        <span className="flex items-center gap-1.5 opacity-80">
          {stars}
          <span className="font-mono text-[11px] font-bold text-slate-300">
            {car.rating.toFixed(1)}
          </span>
        </span>
      </motion.div>
    </motion.div>
  );
}
import React from 'react';
import { motion } from 'framer-motion';

export default function HeroFilmStrip({
  fleet,
  activeIndex,
  reduced,
  onSelect,
  onCursorEnter,
  onCursorLeave,
}) {
  return (
    <div className="relative">
      <div className="flex items-center gap-2.5 md:gap-3 overflow-x-auto py-1">
        {fleet.map((c, i) => {
          const isActive = i === activeIndex;
          return (
            <motion.button
              key={`film-${c.id}`}
              type="button"
              aria-label={`Show ${c.brand} ${c.model}`}
              onClick={() => onSelect(i)}
              onMouseEnter={onCursorEnter}
              onMouseLeave={onCursorLeave}
              whileHover={reduced ? undefined : { scale: 1.05, y: -2 }}
              animate={isActive && !reduced ? { scale: 1.06 } : { scale: 1 }}
              transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className={`relative shrink-0 w-24 sm:w-28 aspect-[16/10] rounded-xl overflow-hidden border text-left focus:outline-none transition-colors duration-300 ${
                isActive
                  ? 'border-amber-400/70 bg-dark-850 shadow-[0_0_26px_-6px_rgba(240,181,73,0.45)]'
                  : 'border-white/10 bg-dark-850/60 hover:border-white/25'
              }`}
            >
              <img
                src={c.img}
                alt=""
                loading="lazy"
                decoding="async"
                draggable="false"
                className="w-full h-full object-cover object-center opacity-75"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/85 via-dark-950/10 to-transparent pointer-events-none" />
              <span
                className={`absolute bottom-1.5 left-2 font-mono text-[9px] font-bold tracking-[0.2em] ${
                  isActive ? 'text-amber-400' : 'text-slate-300/70'
                }`}
              >
                0{i + 1} // {c.brand.toUpperCase()}
              </span>
              {isActive && (
                <motion.span
                  layoutId="film-active-bar"
                  className="absolute bottom-0 inset-x-0 h-0.5 bg-amber-400"
                />
              )}
            </motion.button>
          );
        })}
      </div>
    </div>
  );
}
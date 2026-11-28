import React from 'react';
import { motion, useTransform } from 'framer-motion';

const GHOST_CONFIG = [
  { cls: 'left-[1%] top-[4%] w-[30%]', rot: 2.2, delay: 0, pan: 3 },
  { cls: 'right-[2%] bottom-[4%] w-[32%]', rot: -2.1, delay: 1.2, pan: -4 },
  { cls: 'left-[2%] bottom-[1%] w-[24%]', rot: -1.6, delay: 2, pan: 5 },
];

export default function HeroFloatingCards({
  fleet,
  activeIndex,
  reduced,
  parallaxX,
  parallaxY,
  onCursorEnter,
  onCursorLeave,
  onLaunch,
}) {
  const activeId = fleet[activeIndex]?.id;
  const others = fleet.filter((c) => c.id !== activeId).slice(0, GHOST_CONFIG.length);

  const ghostPanX0 = useTransform(parallaxX, (v) => (reduced ? 0 : v * GHOST_CONFIG[0].pan));
  const ghostPanX1 = useTransform(parallaxX, (v) => (reduced ? 0 : v * GHOST_CONFIG[1].pan));
  const ghostPanX2 = useTransform(parallaxX, (v) => (reduced ? 0 : v * GHOST_CONFIG[2].pan));
  const ghostPanX = [ghostPanX0, ghostPanX1, ghostPanX2];
  const ghostPanY = useTransform(parallaxY, (v) => (reduced ? 0 : v * 3));

  return (
    <div className="absolute inset-0 pointer-events-none hidden md:block" aria-hidden>
      {others.map((c, i) => (
        <motion.div
          key={`ghost-${c.id}`}
          className={`absolute z-10 ${GHOST_CONFIG[i]?.cls ?? ''}`}
          style={{ x: ghostPanX[i], y: ghostPanY }}
        >
          <motion.div
            className="relative rounded-2xl overflow-hidden border border-white/[0.07] pointer-events-auto"
            animate={
              reduced
                ? undefined
                : {
                    y: [0, -10, 0],
                    rotate: [GHOST_CONFIG[i].rot, GHOST_CONFIG[i].rot * 0.5, GHOST_CONFIG[i].rot],
                  }
            }
            transition={{
              duration: 6,
              repeat: Infinity,
              ease: 'easeInOut',
              delay: GHOST_CONFIG[i].delay,
            }}
            onMouseEnter={onCursorEnter}
            onMouseLeave={onCursorLeave}
            onClick={onLaunch ? (e) => onLaunch(c.id)(e) : undefined}
          >
            <img
              src={c.img}
              alt={`${c.brand} ${c.model}`}
              loading="lazy"
              decoding="async"
              draggable="false"
              className="w-full aspect-[16/10] object-cover object-center opacity-60 select-none"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950/85 via-dark-950/10 to-dark-950/20 pointer-events-none" />
            <span className="kicker absolute bottom-2.5 left-3 text-slate-200/90">
              {c.shot}
            </span>
          </motion.div>
        </motion.div>
      ))}
    </div>
  );
}
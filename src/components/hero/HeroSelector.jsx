import React from 'react';
import { motion } from 'framer-motion';

export default function HeroSelector({ fleet, activeIndex, progress, onSelect, reduced }) {
  return (
    <nav aria-label="Featured vehicles" className="pointer-events-auto min-w-0">
      <div className="flex lg:flex-col gap-1 lg:gap-0 overflow-x-auto lg:overflow-visible no-scrollbar pr-1">
        {fleet.map((vehicle, i) => {
          const isActive = i === activeIndex;
          return (
            <button
              key={vehicle.id}
              onClick={() => onSelect(i)}
              aria-pressed={isActive}
              aria-current={isActive ? 'true' : undefined}
              className="group flex items-center gap-2.5 px-2.5 py-2 lg:px-0 lg:py-2 text-left transition-opacity"
            >
              <span
                className={`kicker transition-colors ${
                  isActive ? 'text-cyan-300' : 'text-[#77756F] group-hover:text-[#A8A6A0]'
                }`}
              >
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="min-w-0 flex-1">
                <span
                  className={`block text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-300 ${
                    isActive ? 'text-[#F5F3EE]' : 'text-[#77756F] group-hover:text-[#A8A6A0]'
                  }`}
                >
                  {vehicle.brand} <span className="text-[#77756F]">{vehicle.model}</span>
                </span>
                <span className="block h-px w-full mt-1.5 bg-white/[0.06] overflow-hidden">
                  <motion.span
                    className="block h-full bg-cyan-400 origin-left"
                    style={{ scaleX: isActive ? (reduced ? 1 : progress) : 0 }}
                  />
                </span>
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
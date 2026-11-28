/**
 * CinematicHero — an ultra-cinematic, film-style automotive hero.
 *
 * One active slide at a time driven by a plain timer:
 *   show (8s) → slow exit → activeIndex advances → new slide mounts
 *   at its initial state → animates to opacity 1 → stays visible.
 *
 * Layout: full-bleed dark scene with letterbox edges, a clean 2-column
 * grid — left column (55-60%) stacks code label, headline, subtext, specs
 * pills and price; right column (40-45%) holds ONE focused hero showcase
 * card for the selected car. A dedicated sticky bottom bar (translucent
 * glass) owns the interactive film-strip selector, fully isolated from
 * the text via generous bottom margin.
 *
 * Respects prefers-reduced-motion: no gate, no autorotation, no parallax,
 * no idle drift, no swipe.
 */
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useMotionValue,
  useSpring,
} from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { HERO_FLEET } from './heroFleet';
import HeroBackground from './HeroBackground';
import HeroText from './HeroText';
import HeroCTA from './HeroCTA';
import HeroCursor from './HeroCursor';
import HeroLoading from './HeroLoading';
import HeroFilmStrip from './HeroFilmStrip';

const SHOT_INTERVAL = 8000;
const EXIT_DURATION = 0.7;
const CAR_EASE = [0.22, 1, 0.36, 1];
const EASE_PRIMARY = [0.16, 1, 0.3, 1];

export default function CinematicHero() {
  const reduced = useReducedMotion();
  const navigate = useNavigate();
  const sectionRef = useRef(null);

  const [activeIndex, setActiveIndex] = useState(0);
  const [booted, setBooted] = useState(false);
  const [ready, setReady] = useState(false);
  const [cursorActive, setCursorActive] = useState(false);
  const [launching, setLaunching] = useState(false);
  const swipeEnabled =
    typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;

  const active = HERO_FLEET[activeIndex];

  /* ── Boot timing: gate, then hand over to the scene ──────── */
  useEffect(() => {
    const t = setTimeout(() => setBooted(true), reduced ? 350 : 1450);
    return () => clearTimeout(t);
  }, [reduced]);

  /* ── Scroll parallax ─────────────────────────────────────── */
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  });
  const mediaScale = useTransform(scrollYProgress, [0, 1], [1, 0.96]);
  const stageY = useTransform(scrollYProgress, [0, 1], ['0%', '4%']);
  const contentY = useTransform(scrollYProgress, [0, 1], [0, -30]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0.3]);
  const bgDarken = useTransform(scrollYProgress, [0, 1], [0, 0.55]);

  /* ── Mouse parallax: tiny, for depth only ────────────────── */
  const mx = useMotionValue(0);
  const my = useMotionValue(0);
  const parallaxX = useSpring(mx, { stiffness: 55, damping: 22, mass: 0.5 });
  const parallaxY = useSpring(my, { stiffness: 55, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (reduced) return undefined;
    const onMove = (e) => {
      mx.set((e.clientX / window.innerWidth - 0.5) * 2);
      my.set((e.clientY / window.innerHeight - 0.5) * 2);
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => window.removeEventListener('mousemove', onMove);
  }, [reduced, mx, my]);

  /* ── Auto-advancing scenes: plain timer, cleaned up ──────── */
  useEffect(() => {
    if (!ready || reduced) return undefined;
    const t = setTimeout(() => {
      setActiveIndex((i) => (i + 1) % HERO_FLEET.length);
    }, SHOT_INTERVAL);
    return () => clearTimeout(t);
  }, [activeIndex, ready, reduced]);

  const goToSlide = (i) => {
    if (launching) return;
    setActiveIndex((i + HERO_FLEET.length) % HERO_FLEET.length);
  };

  const handleLaunch = (carId) => (e) => {
    if (launching) return;
    e.preventDefault();
    setLaunching(true);
    setCursorActive(false);
    window.setTimeout(() => {
      navigate(`/cars/${carId}`, { state: { fromHero: true } });
    }, 340);
  };

  const SIDE = reduced ? 0 : undefined;

  return (
    <>
      {/* Loading gate */}
      <AnimatePresence onExitComplete={() => setReady(true)}>
        {!booted && <HeroLoading />}
      </AnimatePresence>

      <section
        ref={sectionRef}
        className="relative w-full overflow-hidden -mt-20"
        style={{ height: 'min(100svh, 980px)', minHeight: 640 }}
        aria-label="DriveShare cinematic hero"
      >
        {booted && (
          <>
            <HeroBackground
              glowColor={active.glow}
              parallaxX={parallaxX}
              parallaxY={parallaxY}
              reduced={reduced}
            />

            {/* letterbox edges — top + bottom film bars */}
            <div
              aria-hidden
              className="absolute inset-x-0 top-0 z-10 h-20 sm:h-24 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to bottom, rgba(8,8,11,0.92) 0%, rgba(8,8,11,0.5) 45%, transparent 100%)',
              }}
            />
            <div
              aria-hidden
              className="absolute inset-x-0 bottom-0 z-10 h-24 sm:h-32 pointer-events-none"
              style={{
                background:
                  'linear-gradient(to top, rgba(8,8,11,0.9) 0%, rgba(8,8,11,0.45) 55%, transparent 100%)',
              }}
            />

            {/* scroll-linked darkening over the scene */}
            <motion.div
              aria-hidden
              className="absolute inset-0 z-10 bg-dark-950 pointer-events-none"
              style={{ opacity: SIDE === undefined ? bgDarken : 0 }}
            />

            {/* Main 2-column composition — left text, right single showcase card */}
            <motion.div
              className="relative z-20 h-full flex flex-col"
              style={SIDE === undefined ? { y: contentY, opacity: contentOpacity } : undefined}
              animate={launching ? { opacity: 0.4, scale: 1.01 } : { opacity: 1, scale: 1 }}
              transition={{ duration: 0.3, ease: 'easeIn' }}
            >
              {/* pt-32 isolates headline below the navbar; pb-28 clears the bottom dock */}
              <div className="h-full max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-14 pt-32 pb-28 flex flex-col">
                <div className="flex-1 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-center min-h-0">
                  {/* Left column (55-60%) — code, headline, subtext, specs, price */}
                  <div className="lg:col-span-7 order-2 lg:order-1 relative min-h-0 py-2">
                    <div
                      aria-hidden
                      className="absolute -inset-x-8 -inset-y-12 pointer-events-none -z-10"
                      style={{
                        background:
                          'radial-gradient(85% 70% at 15% 50%, rgba(8,8,11,0.6), transparent 75%)',
                      }}
                    />
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={`hero-text-${activeIndex}`}
                        initial={{ opacity: 0, y: reduced ? 0 : 15, filter: 'blur(6px)' }}
                        animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                        exit={{
                          opacity: 0,
                          y: reduced ? 0 : -15,
                          filter: 'blur(6px)',
                          transition: {
                            duration: reduced ? 0.15 : EXIT_DURATION,
                            ease: 'easeIn',
                          },
                        }}
                        transition={{ duration: reduced ? 0.15 : 0.7, ease: EASE_PRIMARY }}
                      >
                        <HeroText
                          car={active}
                          index={activeIndex}
                          staggered={activeIndex !== 0}
                          reduced={reduced}
                          parallaxX={parallaxX}
                        />
                        <HeroCTA
                          delay={reduced ? 0 : activeIndex === 0 ? 1.9 : 1.2}
                          reduced={reduced}
                        />
                      </motion.div>
                    </AnimatePresence>
                  </div>

                  {/* Right column (40-45%) — ONE focused hero showcase card */}
                  <motion.div
                    className="lg:col-span-5 order-1 lg:order-2 min-h-0"
                    style={SIDE === undefined ? { y: stageY, scale: mediaScale } : undefined}
                    drag={swipeEnabled && !reduced && !launching ? 'x' : false}
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.12}
                    onDragEnd={(_e, info) => {
                      if (info.offset.x < -60) {
                        goToSlide(activeIndex + 1);
                      } else if (info.offset.x > 60) {
                        goToSlide(activeIndex - 1);
                      }
                    }}
                  >
                    <div className="relative w-full h-[300px] sm:h-[380px] lg:h-[460px]">
                      {/* ambient radial glow behind the central car */}
                      <div
                        aria-hidden
                        className="absolute inset-0 pointer-events-none"
                        style={{
                          background:
                            'radial-gradient(55% 55% at 50% 45%, rgba(240,181,73,0.14), transparent 72%)',
                        }}
                      />

                      {/* Active car — keyed, mounts at its initial state, animates in */}
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={`hero-car-${activeIndex}`}
                          initial={{
                            opacity: 0,
                            x: reduced ? 0 : 36,
                            scale: 0.98,
                            filter: 'blur(6px)',
                          }}
                          animate={{ opacity: 1, x: 0, scale: 1, filter: 'blur(0px)' }}
                          exit={{
                            opacity: 0,
                            x: reduced ? 0 : -30,
                            scale: 0.985,
                            filter: 'blur(6px)',
                            transition: {
                              duration: reduced ? 0.15 : 1.2,
                              ease: 'easeIn',
                            },
                          }}
                          transition={{ duration: reduced ? 0.3 : 2, ease: CAR_EASE }}
                          className="absolute inset-0 z-20 flex items-center justify-center"
                        >
                          <button
                            type="button"
                            onClick={handleLaunch(active.id)}
                            onMouseEnter={() => setCursorActive(true)}
                            onMouseLeave={() => setCursorActive(false)}
                            aria-label={`View ${active.brand} ${active.model}`}
                            className="group block w-[80%] sm:w-[70%] lg:w-[88%] max-w-[520px] mx-auto text-left"
                          >
                            <motion.div
                              className="relative rounded-[26px] overflow-hidden border border-white/[0.08] shadow-card transition-[filter,border-color] duration-700 ease-smooth group-hover:brightness-110 group-hover:border-amber-400/40"
                              animate={reduced ? undefined : { y: [0, -10, 0] }}
                              transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut' }}
                            >
                              <div className="relative aspect-[16/10] overflow-hidden">
                                <img
                                  src={active.img}
                                  alt={`${active.brand} ${active.model}`}
                                  loading="eager"
                                  decoding="async"
                                  draggable="false"
                                  className="w-full h-full object-cover object-center select-none"
                                />

                                {/* cinematic grade */}
                                <div
                                  aria-hidden
                                  className="absolute inset-0 pointer-events-none"
                                  style={{
                                    background:
                                      'linear-gradient(120deg, rgba(8,8,11,0.5) 0%, rgba(8,8,11,0) 38%, rgba(8,8,11,0) 62%, rgba(8,8,11,0.45) 100%)',
                                  }}
                                />
                                <div
                                  aria-hidden
                                  className="absolute inset-0 pointer-events-none"
                                  style={{
                                    background:
                                      'linear-gradient(to top, rgba(8,8,11,0.45) 0%, transparent 45%)',
                                  }}
                                />

                                <span className="kicker absolute top-4 left-5 text-slate-100/90 drop-shadow">
                                  {active.brand}
                                </span>
                                <span className="display absolute top-3.5 right-5 text-xl font-black text-white/[0.85] leading-none">
                                  {active.year}
                                </span>
                              </div>
                            </motion.div>
                          </button>
                        </motion.div>
                      </AnimatePresence>
                    </div>
                  </motion.div>
                </div>
              </div>
            </motion.div>

            {/* Dedicated bottom dock — sticky glass bar owning the film-strip selector */}
            <div className="absolute inset-x-0 bottom-0 z-30 border-t border-white/10 bg-black/60 backdrop-blur-xl">
              <div className="max-w-7xl mx-auto w-full px-5 sm:px-8 lg:px-14 py-3 sm:py-4 flex items-center gap-6">
                <span className="hidden lg:block shrink-0 font-mono text-[10px] font-bold uppercase tracking-[0.25em] text-slate-500">
                  Select vehicle
                </span>
                <div className="flex-1 min-w-0 flex justify-start lg:justify-center">
                  <HeroFilmStrip
                    fleet={HERO_FLEET}
                    activeIndex={activeIndex}
                    reduced={reduced}
                    onSelect={goToSlide}
                    onCursorEnter={() => setCursorActive(true)}
                    onCursorLeave={() => setCursorActive(false)}
                  />
                </div>
              </div>
            </div>

            {/* Custom cursor */}
            {!reduced && ready && (
              <HeroCursor active={cursorActive && !launching} x={parallaxX} y={parallaxY} />
            )}
          </>
        )}
      </section>
    </>
  );
}
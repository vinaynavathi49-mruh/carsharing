/**
 * CinematicHero — Real car video-based hero section.
 *
 * Video asset paths (drop your MP4 files here):
 *   /public/videos/car-day.mp4    — daytime driving/drifting footage
 *   /public/videos/car-night.mp4  — nighttime driving footage
 *
 * Fallback: If the video fails or is not present, a photographic
 * poster image is shown instead (graceful degradation).
 *
 * Respects prefers-reduced-motion — shows static poster on reduced motion.
 */
import React, { useRef, useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useScene } from '../../context/SceneContext';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import Button from '../common/Button';
import {
  Compass,
  KeyRound,
  ChevronDown,
  Sun,
  Moon,
  Sparkles
} from 'lucide-react';

// ─── Video / Poster configuration ───────────────────────────────────────────
// Place your real car footage at these paths in /public/videos/
const VIDEO_DAY = '/videos/car-day.mp4';
const VIDEO_NIGHT = '/videos/car-night.mp4';

// Fallback poster images (real automotive photos from Unsplash)
const POSTER_DAY = 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1600&q=80';
const POSTER_NIGHT = 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1600&q=80';
// ────────────────────────────────────────────────────────────────────────────

function DayNightToggle({ isDaytime, onToggle }) {
  return (
    <button
      onClick={onToggle}
      aria-label={isDaytime ? 'Switch to Night Mode' : 'Switch to Day Mode'}
      title={isDaytime ? 'Switch to Night Mode' : 'Switch to Day Mode'}
      className={`
        relative flex items-center gap-2 px-4 py-2 rounded-full border text-xs font-bold
        backdrop-blur-xl transition-all duration-700 select-none
        ${isDaytime
          ? 'bg-amber-400/20 border-amber-400/50 text-amber-300 hover:bg-amber-400/30'
          : 'bg-indigo-900/50 border-indigo-400/40 text-indigo-200 hover:bg-indigo-800/60'}
      `}
    >
      {/* Track */}
      <span className="relative inline-flex w-9 h-5 rounded-full border border-white/20 overflow-hidden flex-shrink-0"
        style={{ background: isDaytime ? 'linear-gradient(to right,#f59e0b,#fcd34d)' : 'linear-gradient(to right,#1e1b4b,#3730a3)' }}>
        <motion.span
          layout
          transition={{ type: 'spring', stiffness: 500, damping: 35 }}
          className={`absolute top-0.5 w-4 h-4 rounded-full shadow-md flex items-center justify-center text-[9px]
            ${isDaytime ? 'left-0.5 bg-white' : 'left-4 bg-indigo-200'}`}
        >
          {isDaytime ? '☀' : '🌙'}
        </motion.span>
      </span>
      <span className="hidden sm:inline">
        {isDaytime ? 'Daytime' : 'Night Drive'}
      </span>
    </button>
  );
}

export default function CinematicHero() {
  const { isDaytime, toggleScene } = useScene();
  const prefersReducedMotion = useReducedMotion();

  const videoRef = useRef(null);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [videoError, setVideoError] = useState(false);
  const [prevDaytime, setPrevDaytime] = useState(isDaytime);
  const [transitioning, setTransitioning] = useState(false);

  const currentVideo = isDaytime ? VIDEO_DAY : VIDEO_NIGHT;
  const currentPoster = isDaytime ? POSTER_DAY : POSTER_NIGHT;

  // On day/night change: fade out → swap src → fade in
  useEffect(() => {
    if (isDaytime === prevDaytime) return;
    setTransitioning(true);
    const t = setTimeout(() => {
      setPrevDaytime(isDaytime);
      setVideoLoaded(false);
      setVideoError(false);
      if (videoRef.current) {
        videoRef.current.load();
        videoRef.current.play().catch(() => { });
      }
      setTransitioning(false);
    }, 600);
    return () => clearTimeout(t);
  }, [isDaytime]);

  useEffect(() => {
    if (!videoRef.current || prefersReducedMotion) return;
    videoRef.current.play().catch(() => setVideoError(true));
  }, [prefersReducedMotion]);

  // Night overlay tint — added on top of video for atmosphere
  const nightOverlayOpacity = isDaytime ? 0 : 0.45;

  return (
    <section
      className="relative w-full overflow-hidden"
      style={{ height: 'min(100vh, 900px)' }}
      aria-label="DriveShare cinematic hero"
    >
      {/* ── VIDEO / POSTER LAYER ─────────────────────────────────── */}
      <div className="absolute inset-0 z-0">
        {!prefersReducedMotion && !videoError ? (
          <motion.video
            ref={videoRef}
            key={currentVideo}
            src={currentVideo}
            poster={currentPoster}
            autoPlay
            muted
            loop
            playsInline
            preload="metadata"
            onCanPlay={() => setVideoLoaded(true)}
            onError={() => setVideoError(true)}
            animate={{ opacity: transitioning ? 0 : videoLoaded ? 1 : 0 }}
            initial={{ opacity: 0 }}
            transition={{ duration: 0.7, ease: 'easeInOut' }}
            className="w-full h-full object-cover object-center"
            style={{ display: 'block' }}
          />
        ) : null}

        {/* Fallback / Poster shown when video not yet loaded or error or reduced motion */}
        {(!videoLoaded || videoError || prefersReducedMotion) && (
          <motion.div
            key={`poster-${isDaytime}`}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7 }}
            className="absolute inset-0"
          >
            <img
              src={currentPoster}
              alt="DriveShare — real car on cinematic road"
              className="w-full h-full object-cover object-center"
              loading="eager"
            />
          </motion.div>
        )}
      </div>

      {/* ── ATMOSPHERIC OVERLAYS ─────────────────────────────────── */}
      {/* Main left-side dark gradient for text legibility */}
      <div
        className="absolute inset-0 z-10 pointer-events-none transition-all duration-700"
        style={{
          background: isDaytime
            ? 'linear-gradient(105deg, rgba(6,8,13,0.82) 0%, rgba(6,8,13,0.45) 55%, rgba(6,8,13,0.08) 100%)'
            : 'linear-gradient(105deg, rgba(3,4,10,0.92) 0%, rgba(3,4,10,0.60) 55%, rgba(3,4,10,0.12) 100%)'
        }}
      />

      {/* Night blue-indigo tint over the entire frame */}
      <motion.div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'rgba(10, 10, 40, 1)' }}
        animate={{ opacity: nightOverlayOpacity }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />

      {/* Daytime warm amber tint (subtle) */}
      <motion.div
        className="absolute inset-0 z-10 pointer-events-none"
        style={{ background: 'rgba(251, 191, 36, 0.06)' }}
        animate={{ opacity: isDaytime ? 1 : 0 }}
        transition={{ duration: 0.8, ease: 'easeInOut' }}
      />

      {/* Bottom vignette */}
      <div className="absolute bottom-0 inset-x-0 h-48 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(to top, rgba(6,8,13,0.95) 0%, transparent 100%)' }} />

      {/* ── DAY/NIGHT TOGGLE — TOP RIGHT ─────────────────────────── */}
      <div className="absolute top-24 right-4 sm:right-8 z-30">
        <DayNightToggle isDaytime={isDaytime} onToggle={toggleScene} />
      </div>

      {/* ── HERO TEXT & CTA ──────────────────────────────────────── */}
      <div className="relative z-20 h-full flex flex-col justify-center px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
        <div className="max-w-2xl space-y-5 sm:space-y-7">
          {/* Brand eyebrow */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border backdrop-blur-md"
            style={{
              background: 'rgba(0,240,255,0.08)',
              borderColor: 'rgba(0,240,255,0.3)'
            }}
          >
            <Sparkles className="w-3 h-3 text-cyan-400" />
            <span className="text-[11px] font-bold text-cyan-300 tracking-widest font-mono uppercase">
              DriveShare &bull; Premium P2P Car Sharing
            </span>
          </motion.div>

          {/* Main headline */}
          <motion.h1
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-black text-white font-display leading-[1.04] tracking-tight"
          >
            Your journey.<br />
            Your car.<br />
            <span className="text-transparent bg-clip-text"
              style={{ backgroundImage: 'linear-gradient(135deg, #00f0ff 0%, #818cf8 100%)' }}>
              Your choice.
            </span>
          </motion.h1>

          {/* Sub-copy */}
          <motion.p
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="text-base sm:text-lg text-slate-200 leading-relaxed max-w-lg font-normal"
          >
            Rent exceptional sports cars, electric vehicles, and luxury sedans from verified local hosts — across India's top cities.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.5 }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <Link to="/explore">
              <Button
                variant="primary"
                size="lg"
                icon={Compass}
                className="font-bold shadow-[0_0_24px_rgba(0,240,255,0.4)]"
              >
                Explore Cars
              </Button>
            </Link>
            <Link to="/become-host">
              <Button variant="secondary" size="lg" icon={KeyRound}>
                List Your Car
              </Button>
            </Link>
          </motion.div>

          {/* Scene indicator badge */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.7 }}
            className="flex items-center gap-2 pt-1"
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={isDaytime ? 'day' : 'night'}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 8 }}
                transition={{ duration: 0.35 }}
                className="text-xs font-mono font-bold flex items-center gap-1.5 px-3 py-1 rounded-full backdrop-blur-md border"
                style={{
                  background: isDaytime ? 'rgba(251,191,36,0.12)' : 'rgba(99,102,241,0.15)',
                  borderColor: isDaytime ? 'rgba(251,191,36,0.3)' : 'rgba(99,102,241,0.35)',
                  color: isDaytime ? '#fcd34d' : '#a5b4fc'
                }}
              >
                {isDaytime ? <Sun className="w-3 h-3" /> : <Moon className="w-3 h-3" />}
                {isDaytime ? 'Daylight Drive' : 'Night Drive'}
              </motion.span>
            </AnimatePresence>
          </motion.div>
        </div>
      </div>

      {/* ── SCROLL CUE ───────────────────────────────────────────── */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 pointer-events-none"
      >
        <span className="text-[10px] font-mono text-slate-400 tracking-widest uppercase">Scroll</span>
        <ChevronDown className="w-4 h-4 text-cyan-400 animate-bounce" />
      </motion.div>

      {/* ── VIDEO PLACEMENT GUIDE (only shown when no video found) ── */}
      {videoError && (
        <div className="absolute bottom-20 right-6 z-20 max-w-xs p-4 rounded-2xl border border-cyan-500/20 bg-dark-950/80 backdrop-blur-md text-left hidden lg:block">
          <p className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider mb-1">Add Real Car Video</p>
          <p className="text-[11px] text-slate-300 leading-relaxed font-mono">
            Drop your driving footage at:<br />
            <span className="text-cyan-300">/public/videos/car-day.mp4</span><br />
            <span className="text-indigo-300">/public/videos/car-night.mp4</span>
          </p>
        </div>
      )}
    </section>
  );
}

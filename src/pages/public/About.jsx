import React from 'react';
import { motion } from 'framer-motion';
import SectionHeading, { Kicker } from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import { ShieldCheck, Award, HeartHandshake, Car, Sparkles, MapPin } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

const STATS = [
  {
    value: '₹50 Cr+',
    label: 'Fleet Assets Managed',
    subtext: 'Handpicked luxury & performance cars',
  },
  {
    value: '100%',
    label: 'Verified Hosts & Drivers',
    subtext: 'Strict background & identity screening',
  },
  {
    value: '12+',
    label: 'Metro Cities in India',
    subtext: 'Bengaluru, Mumbai, Delhi & beyond',
  },
];

export default function About() {
  const leadership = [
    {
      name: "Aditya Roy Kapoor",
      role: "Co-Founder & CEO",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      bio: "Former automotive executive and tech entrepreneur with a vision to democratize luxury mobility across India."
    },
    {
      name: "Sneha Sen",
      role: "Chief Technology Officer",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
      bio: "Pioneered real-time telematics and digital keyless access systems for high-performance fleets."
    },
    {
      name: "Vikramaditya Singhania",
      role: "VP of Trust & Safety",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
      bio: "Oversees underwriting, guest vetting algorithms, and our ₹50 Lakh host protection guarantee."
    }
  ];

  const values = [
    {
      icon: ShieldCheck,
      index: '01',
      title: 'Trust, Engineered',
      body: 'Biometric guest verification, ₹50 Lakh host protection, and 24/7 roadside assistance on every single trip.'
    },
    {
      icon: Award,
      index: '02',
      title: 'Relentless Quality',
      body: 'Every vehicle passes a 150-point inspection before it earns its spot on our platform — and before every handover.'
    },
    {
      icon: HeartHandshake,
      index: '03',
      title: 'A Two-Sided Promise',
      body: 'Guests get effortless access to extraordinary cars; hosts get protected, predictable income. Everyone wins on DriveShare.'
    }
  ];

  return (
    <div className="pb-20 sm:pb-28 bg-noise">
      {/* Hero — full-bleed cinematic */}
      <section className="relative w-full overflow-hidden min-h-[640px] lg:min-h-[760px] flex items-center -mt-20">
        {/* Full-bleed background with Ken Burns zoom */}
        <motion.div
          aria-hidden
          className="absolute inset-0"
          animate={{ scale: [1, 1.08, 1] }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut' }}
        >
          <img
            src="https://images.unsplash.com/photo-1489824904134-891ab64532f1?auto=format&fit=crop&w=2400&q=85"
            alt=""
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-center"
          />
        </motion.div>

        {/* Atmospheric vignette overlays */}
        <div aria-hidden className="absolute inset-0 bg-gradient-to-b from-black via-black/80 to-black" />
        <div
          aria-hidden
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(120% 90% at 50% 40%, rgba(0,0,0,0.1) 0%, rgba(0,0,0,0.55) 70%, rgba(0,0,0,0.9) 100%)',
          }}
        />

        {/* Content */}
        <div className="relative z-10 w-full max-w-4xl mx-auto px-5 sm:px-8 pt-28 lg:pt-32 pb-24 text-center">
          <span className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs tracking-[0.25em] px-4 py-1.5 rounded-full uppercase shadow-[0_0_20px_rgba(245,158,11,0.15)]">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            About DriveShare
          </span>

          {/* staggered headline */}
          <motion.h1
            className="display text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.03] mt-7"
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.08 } } }}
          >
            {('Redefining How India Drives & Shares.').split(' ').map((word, i, arr) => {
              const isAccent = i >= arr.indexOf('Drives');
              return (
                <span key={i} className="inline-block overflow-hidden align-bottom">
                  <motion.span
                    className={`inline-block will-change-transform ${
                      isAccent
                        ? 'bg-clip-text text-transparent bg-gradient-to-r from-amber-300 via-amber-500 to-amber-600'
                        : ''
                    }`}
                    variants={{
                      hidden: { y: '110%', opacity: 0 },
                      visible: { y: '0%', opacity: 1, transition: { duration: 0.8, ease: EASE } },
                    }}
                  >
                    {word}
                    {i < arr.length - 1 ? '\u00A0' : ''}
                  </motion.span>
                </span>
              );
            })}
          </motion.h1>

          <motion.p
            className="text-neutral-300 text-lg max-w-3xl mx-auto leading-relaxed mt-7"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9, ease: EASE }}
          >
            Founded in Bengaluru, DriveShare was born from a simple belief: the world's most
            exhilarating cars shouldn't spend 95% of their lives parked in driveways.
          </motion.p>

          {/* 3 brand metric cards */}
          <motion.div
            className="grid grid-cols-1 sm:grid-cols-3 gap-4 sm:gap-5 mt-12"
            initial="hidden"
            animate="visible"
            variants={{ hidden: {}, visible: { transition: { staggerChildren: 0.15, delayChildren: 1.1 } } }}
          >
            {STATS.map((s) => (
              <motion.div
                key={s.label}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: EASE } },
                }}
                className="backdrop-blur-xl bg-neutral-900/60 border border-white/10 rounded-2xl p-6 text-center group hover:border-amber-500/40 transition-all duration-500"
              >
                <div className="text-3xl lg:text-4xl font-extrabold font-mono text-amber-400">
                  {s.value}
                </div>
                <div className="mt-2 text-[11px] font-bold uppercase tracking-[0.16em] text-slate-200">
                  {s.label}
                </div>
                <div className="mt-1.5 text-xs text-slate-400">{s.subtext}</div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Story + Metrics */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-24 sm:mt-32">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <span className="display block text-6xl font-black text-neutral-900/[0.06] dark:text-white/[0.06] select-none tracking-tight">
                DS
              </span>
              <h2 className="display text-3xl sm:text-4xl text-neutral-900 dark:text-white tracking-tight leading-[1.05] mt-4">
                Born in Bengaluru.
                <br />
                Driven by{' '}
                <span className="gradient-text-accent">belief.</span>
              </h2>
              <p className="text-sm text-neutral-600 dark:text-slate-400 leading-relaxed">
                From our first handover to a nationwide community, DriveShare turns idle vehicles into experiences — one flawless pickup at a time.
              </p>
              <ul className="space-y-3 pt-2">
                <li className="flex items-center gap-3 text-xs text-neutral-600 dark:text-slate-400">
                  <span className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  Headquartered in Bengaluru, serving metros across India
                </li>
                <li className="flex items-center gap-3 text-xs text-neutral-600 dark:text-slate-400">
                  <span className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                    <Car className="w-4 h-4" />
                  </span>
                  A curated fleet of 2,500+ extraordinary vehicles
                </li>
                <li className="flex items-center gap-3 text-xs text-neutral-600 dark:text-slate-400">
                  <span className="w-8 h-8 rounded-lg bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  Condition-checked and detailed before every trip
                </li>
              </ul>
            </Reveal>
          </div>

          <div className="lg:col-span-7">
            <Reveal delay={0.1}>
              <div className="grid grid-cols-2 gap-px overflow-hidden rounded-3xl border border-neutral-200 dark:border-white/[0.07] bg-dark-950">
                <div className="bg-white/[0.04] dark:bg-dark-900/60 p-8 sm:p-10 text-center">
                  <div className="display text-3xl sm:text-4xl text-neutral-900 dark:text-white leading-none">25,000+</div>
                  <div className="kicker text-neutral-500 dark:text-slate-500 mt-3 block">Trips Completed</div>
                </div>
                <div className="bg-white/[0.04] dark:bg-dark-900/60 p-8 sm:p-10 text-center">
                  <div className="display text-3xl sm:text-4xl text-cyan-400 leading-none">2,500+</div>
                  <div className="kicker text-neutral-500 dark:text-slate-500 mt-3 block">Verified Vehicles</div>
                </div>
                <div className="bg-white/[0.04] dark:bg-dark-900/60 p-8 sm:p-10 text-center">
                  <div className="display text-3xl sm:text-4xl text-emerald-400 leading-none">₹15 Cr+</div>
                  <div className="kicker text-neutral-500 dark:text-slate-500 mt-3 block">Paid Out to Hosts</div>
                </div>
                <div className="bg-white/[0.04] dark:bg-dark-900/60 p-8 sm:p-10 text-center">
                  <div className="display text-3xl sm:text-4xl text-amber-400 leading-none">4.94 ★</div>
                  <div className="kicker text-neutral-500 dark:text-slate-500 mt-3 block">Average Guest Score</div>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="mt-24 sm:mt-32 border-y border-neutral-200 dark:border-white/[0.07] bg-white/50 dark:bg-dark-925/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <SectionHeading
            align="center"
            kicker="Our Promise"
            title="Built on"
            titleAccent="Trust."
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {values.map(({ icon: Icon, index, title, body }, i) => (
              <Reveal key={index} delay={i * 0.1}>
                <div className="group relative border-t border-neutral-200 dark:border-white/10 pt-8">
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="display text-4xl font-black text-neutral-900/[0.06] dark:text-white/[0.06] group-hover:text-cyan-500/20 transition-colors duration-500">
                      {index}
                    </span>
                  </div>
                  <h3 className="display text-xl text-neutral-900 dark:text-white mb-3">{title}</h3>
                  <p className="text-sm text-neutral-600 dark:text-slate-400 leading-relaxed">{body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-24 sm:mt-32">
        <SectionHeading
          align="center"
          kicker="Our Leadership"
          title="Behind the"
          titleAccent="Platform."
          className="mb-14"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
          {leadership.map((member, i) => (
            <Reveal key={i} delay={i * 0.1} className="h-full">
              <div className="group h-full p-8 rounded-2xl glass-card text-center space-y-5">
                <img
                  src={member.avatar}
                  alt={member.name}
                  loading="lazy"
                  className="w-24 h-24 rounded-full object-cover mx-auto border-2 border-cyan-500/40 group-hover:border-cyan-400 transition-colors duration-500"
                />
                <div>
                  <h3 className="display text-lg text-neutral-900 dark:text-white">{member.name}</h3>
                  <Kicker className="text-cyan-400 mt-2 block">{member.role}</Kicker>
                </div>
                <p className="text-xs text-neutral-600 dark:text-slate-400 leading-relaxed">{member.bio}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>
    </div>
  );
}
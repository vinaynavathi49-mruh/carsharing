import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import { CATEGORIES, CITIES } from '../../data/mockCars';
import CinematicHero from '../../components/hero/CinematicHero';
import SearchBar from '../../components/car/SearchBar';
import CarGrid from '../../components/car/CarGrid';
import Button from '../../components/common/Button';
import SectionHeading, { Kicker } from '../../components/common/SectionHeading';
import Reveal, { MaskReveal } from '../../components/motion/Reveal';
import {
  ShieldCheck,
  Award,
  Zap,
  ArrowRight,
  CheckCircle2,
  TrendingUp,
} from 'lucide-react';

// Real automotive photography for cinematic scroll sections
const ACTS = [
  {
    id: 'approach',
    act: 'ACT 01',
    title: 'The Approach',
    heading: 'Find your perfect ride.',
    body: 'Browse 2,500+ curated sports cars, electric vehicles, and luxury SUVs from verified hosts in your city.',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Sports car approaching on a wide road',
  },
  {
    id: 'corner',
    act: 'ACT 02',
    title: 'Take The Corner',
    heading: 'Choose from cars near you.',
    body: 'Available in Bengaluru, Mumbai, Delhi NCR, Goa, Hyderabad, Pune, Chennai — with instant doorstep delivery.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Car taking a corner on a mountain road',
  },
  {
    id: 'drift',
    act: 'ACT 03',
    title: 'Controlled Drift',
    heading: 'Book in a few clicks.',
    body: 'Five-step checkout. Transparent pricing. Zero hidden charges. ₹50L insurance included in every trip.',
    image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Sports car drifting with tire smoke',
  },
  {
    id: 'sprint',
    act: 'ACT 04',
    title: 'Full Throttle',
    heading: 'Start your journey.',
    body: 'Digital QR boarding pass. Keyless vehicle handover. Drive away in minutes — no counters, no queues.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Car accelerating at full speed on highway',
  },
];

function ActSection({ section, isEven }) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-stretch">
      {/* Image */}
      <div className={`lg:col-span-7 relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/[0.07] bg-dark-900 aspect-[16/10] lg:aspect-auto lg:min-h-[420px] ${isEven ? 'lg:order-2' : ''}`}>
        <Reveal y={40} duration={1.1}>
          <div className="relative h-full group overflow-hidden">
            <img
              src={section.image}
              alt={section.imageAlt}
              className="w-full h-full object-cover object-center img-hover aspect-[16/10] lg:aspect-auto"
              loading="lazy"
            />
            {/* letterbox bars */}
            <div className="absolute top-0 inset-x-0 h-6 lg:h-8 bg-dark-950/85 pointer-events-none" />
            <div className="absolute bottom-0 inset-x-0 h-6 lg:h-8 bg-dark-950/85 pointer-events-none" />
            <div
              className={`absolute inset-0 pointer-events-none ${
                isEven
                  ? 'bg-gradient-to-r from-dark-950/70 to-transparent'
                  : 'bg-gradient-to-l from-dark-950/70 to-transparent'
              }`}
            />
            {/* big ghost index */}
            <span className="display absolute top-8 right-6 lg:top-10 lg:right-10 text-5xl lg:text-7xl font-black text-white/10 tracking-tight select-none">
              {section.act.split(' ')[1]}
            </span>
          </div>
        </Reveal>
      </div>

      {/* Text */}
      <div className={`lg:col-span-5 flex items-center ${isEven ? 'lg:order-1' : ''}`}>
        <div className={`w-full px-2 lg:px-14 ${isEven ? 'lg:text-right' : ''}`}>
          <Reveal x={isEven ? 40 : -40} y={0} duration={0.9}>
            <div className={`space-y-5 ${isEven ? 'lg:flex lg:flex-col lg:items-end' : ''}`}>
              <Kicker className="text-cyan-400">
                {section.act} • {section.title}
              </Kicker>
              <h3 className="display text-3xl sm:text-4xl lg:text-5xl text-neutral-900 dark:text-white leading-[1.02]">
                {section.heading}
              </h3>
              <p className="text-sm text-neutral-600 dark:text-slate-400 leading-relaxed max-w-md">
                {section.body}
              </p>
              <Link to="/explore" className="inline-block">
                <Button variant="outline" size="sm" icon={ArrowRight} iconPosition="right">
                  Explore Fleet
                </Button>
              </Link>
            </div>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const { cars, setFilters } = useCars();
  const navigate = useNavigate();

  const [estDays, setEstDays] = useState(12);
  const [estDailyRate, setEstDailyRate] = useState(8500);

  const featuredCars = cars.filter(c => c.featured).slice(0, 6);
  const annualEarnings = Math.round(estDays * estDailyRate * 12 * 0.85);

  const handleCategoryClick = (catId) => {
    setFilters(prev => ({ ...prev, category: catId }));
    navigate('/explore');
  };

  const handleCityClick = (city) => {
    setFilters(prev => ({ ...prev, city }));
    navigate('/explore');
  };

  const ADVANTAGES = [
    {
      icon: ShieldCheck,
      index: '01',
      title: '₹50 Lakh Insurance Shield',
      body: 'Every booking includes bumper-to-bumper protection with zero-liability options and 24/7 roadside assistance.',
    },
    {
      icon: Award,
      index: '02',
      title: '100% Verified Hosts',
      body: 'All car owners undergo strict background verification. Vehicles are pre-inspected and delivered in showroom condition.',
    },
    {
      icon: Zap,
      index: '03',
      title: 'Instant Digital Pickup',
      body: 'Skip rental counters entirely. Unlock your vehicle via app or doorstep delivery with a scannable QR boarding pass.',
    },
  ];

  return (
    <div className="pb-24 bg-noise">
      {/* 1. CINEMATIC HERO */}
      <CinematicHero />

      {/* 2. SEARCH BAR */}
      <section className="max-w-5xl mx-auto px-5 sm:px-8 mt-8 relative z-30">
        <Reveal delay={0.15}>
          <SearchBar />
        </Reveal>
      </section>

      {/* 3. VEHICLE CLASSES — editorial tiles */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-24 sm:mt-28">
        <SectionHeading
          kicker="Curated Collections"
          title="Choose Your"
          titleAccent="Class."
          linkLabel="Browse All Cars"
          linkTo="/explore"
          description="From electric city cruisers to open-road supercars — every drive has a character."
          className="mb-10"
        />

        <div className="grid grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
          {CATEGORIES.filter(c => c.id !== 'all').map((cat, i) => (
            <Reveal key={cat.id} delay={i * 0.06} y={24}>
              <button
                onClick={() => handleCategoryClick(cat.id)}
                className="group relative w-full p-6 sm:p-8 text-left rounded-2xl bg-white/70 dark:bg-dark-900/40 border border-neutral-200 dark:border-white/[0.07] hover:border-cyan-500/30 hover:bg-white dark:hover:bg-dark-900/70 overflow-hidden transition-all duration-500 hover:-translate-y-1"
              >
                {/* ghost number */}
                <span className="display absolute top-5 right-6 text-4xl font-black text-neutral-900/[0.05] dark:text-white/[0.05] group-hover:text-cyan-500/15 transition-colors duration-500">
                  {String(i + 1).padStart(2, '0')}
                </span>

                <span className="kicker text-neutral-500 dark:text-slate-500 group-hover:text-cyan-400 transition-colors">
                  Class {String(i + 1).padStart(2, '0')}
                </span>
                <h3 className="display text-2xl sm:text-3xl text-neutral-900 dark:text-white mt-3 tracking-tight group-hover:text-cyan-600 dark:group-hover:text-cyan-300 transition-colors">
                  {cat.label}
                </h3>
                <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.14em] text-neutral-500 dark:text-slate-500 group-hover:text-cyan-400 transition-colors mt-3">
                  Explore <ArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1" />
                </span>

                <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-cyan-500/0 via-cyan-500/50 to-cyan-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              </button>
            </Reveal>
          ))}
        </div>
      </section>

      {/* 4. FEATURED FLEET — asymmetric gallery */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-24 sm:mt-32">
        <SectionHeading
          kicker="Exclusive Spotlight"
          title="Find Your Next"
          titleAccent="Drive."
          linkLabel="View All Vehicles"
          linkTo="/explore"
          description="Top-rated sports, electric, and luxury vehicles available for instant reservation — handpicked by our concierge team."
          className="mb-12"
        />
        <CarGrid cars={featuredCars} layout="editorial" enable3DTilt />
      </section>

      {/* 5. THE DRIVESHARE STORY — acts */}
      <section className="mt-24 sm:mt-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 mb-14">
          <SectionHeading
            align="center"
            kicker="The Journey"
            title="A Cinematic"
            titleAccent="Driving Experience."
            className="mb-12"
          />
        </div>
        <div className="max-w-7xl mx-auto px-5 sm:px-8 space-y-16 lg:space-y-24">
          {ACTS.map((sec, idx) => (
            <ActSection key={sec.id} section={sec} isEven={idx % 2 === 1} />
          ))}
        </div>
      </section>

      {/* 6. WHY DRIVESHARE */}
      <section className="mt-24 sm:mt-32 border-y border-neutral-200 dark:border-white/[0.07] bg-white/50 dark:bg-dark-925/60">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-20 sm:py-28">
          <SectionHeading
            kicker="The DriveShare Advantage"
            title="Mobility Reimagined"
            titleAccent="From The Ground Up."
            align="center"
            className="mb-16"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-8">
            {ADVANTAGES.map(({ icon: Icon, index, title, body }, i) => (
              <Reveal key={index} delay={i * 0.1}>
                <div className="group relative border-t border-neutral-200 dark:border-white/10 pt-8">
                  <div className="flex items-center justify-between mb-6">
                    <span className="w-12 h-12 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                      <Icon className="w-5 h-5" />
                    </span>
                    <span className="display text-3xl font-black text-neutral-900/[0.06] dark:text-white/[0.06] group-hover:text-cyan-500/20 transition-colors duration-500">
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

      {/* 7. HOST EARNINGS ESTIMATOR */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-24 sm:mt-32">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-br from-dark-900 via-dark-925 to-dark-950 p-8 sm:p-14 shadow-card">
          {/* ambient */}
          <div className="absolute -top-32 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7 space-y-8">
              <div>
                <Kicker className="text-emerald-400 mb-3 block">Host & Earn</Kicker>
                <h2 className="display text-3xl sm:text-4xl lg:text-5xl text-white leading-[1.02]">
                  Your car could be your<br />
                  <span className="gradient-text-accent">next income.</span>
                </h2>
              </div>

              <div className="space-y-5">
                <div>
                  <div className="flex justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300 mb-2">
                    <span>Days rented / month</span>
                    <strong className="text-white">{estDays} days</strong>
                  </div>
                  <input
                    type="range" min="4" max="24" value={estDays}
                    onChange={(e) => setEstDays(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
                <div>
                  <div className="flex justify-between text-[11px] font-bold uppercase tracking-[0.14em] text-slate-300 mb-2">
                    <span>Daily rate</span>
                    <strong className="text-white">₹{estDailyRate.toLocaleString('en-IN')}</strong>
                  </div>
                  <input
                    type="range" min="3500" max="35000" step="1000" value={estDailyRate}
                    onChange={(e) => setEstDailyRate(Number(e.target.value))}
                    className="w-full accent-cyan-400 cursor-pointer"
                  />
                </div>
              </div>

              <div className="pt-2">
                <Link to="/become-host">
                  <Button variant="success" size="lg" icon={ArrowRight} iconPosition="right">
                    Start Hosting Today
                  </Button>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5">
              <div className="rounded-2xl bg-dark-950/80 border border-emerald-500/20 p-8 text-center">
                <span className="kicker text-emerald-400 block mb-3">
                  Estimated Annual Earnings
                </span>
                <div className="display text-4xl sm:text-5xl text-white tracking-tight">
                  ₹{annualEarnings.toLocaleString('en-IN')}
                </div>
                <p className="text-xs text-slate-400 mt-3 mb-6">
                  Based on {estDays} days/month at ₹{estDailyRate.toLocaleString('en-IN')}/day after a 15% platform fee.
                </p>
                <div className="space-y-2.5 text-left text-xs text-slate-300 border-t border-white/[0.07] pt-5">
                  {[
                    'Automatic weekly direct bank payouts',
                    'Full guest screening & DL verification',
                    '₹50 lakh vehicle coverage included',
                  ].map(t => (
                    <div key={t} className="flex items-center gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                      <span>{t}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CITIES */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-24 sm:mt-32">
        <SectionHeading
          align="center"
          kicker="Across India"
          title="Major Metros &"
          titleAccent="Tourist Hubs."
          className="mb-12"
        />
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3">
          {CITIES.map((city, i) => (
            <Reveal key={city} delay={i * 0.04} y={16}>
              <button
                onClick={() => handleCityClick(city)}
                className="group w-full p-4 rounded-xl bg-white/70 dark:bg-dark-900/40 border border-neutral-200 dark:border-white/[0.07] hover:border-cyan-500/30 hover:bg-white dark:hover:bg-dark-900/80 transition-all duration-500 text-center"
              >
                <span className="kicker text-[10px] text-cyan-400/70 block mb-1">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="text-xs font-bold text-neutral-900 dark:text-white group-hover:text-cyan-600 dark:group-hover:text-cyan-300 block">{city}</span>
                <span className="text-[10px] text-neutral-500 dark:text-slate-500 mt-1 block uppercase tracking-wider">Rent here</span>
              </button>
            </Reveal>
          ))}
        </div>

        <div className="flex justify-center pt-14">
          <Link to="/become-host" className="inline-flex items-center gap-3 text-neutral-600 dark:text-slate-400 hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors group">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold uppercase tracking-[0.18em] border-b border-neutral-300 dark:border-white/15 group-hover:border-cyan-400/50 pb-1">
              Your car, earning while it's parked
            </span>
          </Link>
        </div>
      </section>

      {/* 9. MASKED FINAL LINE — subtle signed-off header */}
      <div className="pt-24 overflow-hidden" aria-hidden="true">
        <MaskReveal duration={1.2}>
          <span className="display block text-center font-black text-neutral-900/[0.04] dark:text-white/[0.04] whitespace-nowrap tracking-tight text-[14vw]">
            DRIVE DIFFERENT
          </span>
        </MaskReveal>
      </div>
    </div>
  );
}
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import { useScene } from '../../context/SceneContext';
import { CATEGORIES, CITIES } from '../../data/mockCars';
import CinematicHero from '../../components/hero/CinematicHero';
import SearchBar from '../../components/car/SearchBar';
import CarCard from '../../components/car/CarCard';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import {
  ShieldCheck,
  Zap,
  Award,
  ArrowRight,
  CheckCircle2,
  Compass,
  Gauge,
  Timer,
  Wind,
} from 'lucide-react';
import { motion } from 'framer-motion';

// Real automotive photography for cinematic scroll sections
const SCROLL_SECTIONS = [
  {
    id: 'approach',
    label: 'ACT 01 • THE APPROACH',
    heading: 'Find your perfect ride.',
    body: 'Browse 2,500+ curated sports cars, electric vehicles, and luxury SUVs from verified hosts in your city.',
    image: 'https://images.unsplash.com/photo-1544636331-e26879cd4d9b?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Sports car approaching on a wide road',
    align: 'left',
  },
  {
    id: 'corner',
    label: 'ACT 02 • TAKE THE CORNER',
    heading: 'Choose from cars near you.',
    body: 'Available in Bengaluru, Mumbai, Delhi NCR, Goa, Hyderabad, Pune, Chennai — with instant doorstep delivery.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Car taking a corner on a mountain road',
    align: 'right',
  },
  {
    id: 'drift',
    label: 'ACT 03 • CONTROLLED DRIFT',
    heading: 'Book in a few clicks.',
    body: 'Five-step checkout. Transparent pricing. Zero hidden charges. ₹50L insurance included in every trip.',
    image: 'https://images.unsplash.com/photo-1619405399517-d7fce0f13302?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Sports car drifting with tire smoke',
    align: 'left',
  },
  {
    id: 'sprint',
    label: 'ACT 04 • FULL THROTTLE',
    heading: 'Start your journey.',
    body: 'Digital QR boarding pass. Keyless vehicle handover. Drive away in minutes — no counters, no queues.',
    image: 'https://images.unsplash.com/photo-1558618666-fcd25c85cd64?auto=format&fit=crop&w=1400&q=80',
    imageAlt: 'Car accelerating at full speed on highway',
    align: 'right',
  },
];

function ScrollSection({ section, index }) {
  const isLeft = section.align === 'left';

  return (
    <div className={`flex flex-col ${isLeft ? 'lg:flex-row' : 'lg:flex-row-reverse'} gap-0 lg:gap-0 items-stretch overflow-hidden rounded-3xl border border-white/10 shadow-2xl`}>
      {/* Image Side */}
      <div className="relative w-full lg:w-1/2 aspect-[16/10] lg:aspect-auto overflow-hidden">
        <img
          src={section.image}
          alt={section.imageAlt}
          className="w-full h-full object-cover object-center transition-transform duration-700 hover:scale-105"
          loading="lazy"
        />
        {/* Cinematic letterbox bars */}
        <div className="absolute top-0 inset-x-0 h-8 bg-dark-950/80 pointer-events-none" />
        <div className="absolute bottom-0 inset-x-0 h-8 bg-dark-950/80 pointer-events-none" />
        {/* Inner shadow overlay on image edge */}
        <div
          className={`absolute inset-0 pointer-events-none ${isLeft ? 'bg-gradient-to-r from-transparent to-dark-950/60' : 'bg-gradient-to-l from-transparent to-dark-950/60'}`}
        />
      </div>

      {/* Text Side */}
      <div className={`w-full lg:w-1/2 flex flex-col justify-center px-8 sm:px-12 py-10 sm:py-16 bg-dark-900/90 backdrop-blur-sm`}>
        <motion.div
          initial={{ opacity: 0, x: isLeft ? 32 : -32 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="space-y-4 max-w-md"
        >
          <span className="text-[10px] font-bold font-mono text-cyan-400 tracking-widest uppercase block">
            {section.label}
          </span>
          <h3 className="text-2xl sm:text-3xl lg:text-4xl font-black text-white font-display tracking-tight leading-tight">
            {section.heading}
          </h3>
          <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
            {section.body}
          </p>
          <div className="pt-2">
            <Link to="/explore">
              <Button variant="outline" size="sm" icon={ArrowRight} iconPosition="right">
                Explore Fleet
              </Button>
            </Link>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default function Home() {
  const { cars, setFilters } = useCars();
  const { isDaytime } = useScene();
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

  return (
    <div className="space-y-20 sm:space-y-28 pb-20">

      {/* 1. CINEMATIC REAL CAR VIDEO HERO */}
      <CinematicHero />

      {/* 2. SEARCH BAR — floats just below the hero */}
      <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 -mt-8 relative z-30">
        <SearchBar />
      </section>

      {/* 3. VEHICLE CATEGORY TILES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <Badge variant="cyan" size="sm" className="mb-2">CURATED COLLECTIONS</Badge>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
              Browse by Vehicle Class
            </h2>
          </div>
          <Link to="/explore" className="text-xs font-bold text-cyan-400 hover:text-cyan-300 flex items-center gap-1">
            Browse All Cars <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3 sm:gap-4">
          {CATEGORIES.filter(c => c.id !== 'all').map((cat) => (
            <button
              key={cat.id}
              onClick={() => handleCategoryClick(cat.id)}
              className="p-4 rounded-2xl bg-dark-900/70 border border-white/10 hover:border-cyan-500/50 hover:bg-dark-850 backdrop-blur-xl transition-all duration-300 text-left group hover:-translate-y-1 hover:shadow-[0_8px_30px_-8px_rgba(0,240,255,0.2)]"
            >
              <div className="w-10 h-10 rounded-xl bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                <Gauge className="w-5 h-5" />
              </div>
              <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                {cat.label}
              </h3>
              <span className="text-[10px] text-slate-400 mt-0.5 block">
                Explore &rarr;
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* 4. CINEMATIC SCROLL SECTIONS — real car photography */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="text-center max-w-xl mx-auto mb-10">
          <Badge variant="superhost" size="sm" className="mb-2">THE DRIVESHARE STORY</Badge>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
            A cinematic driving experience
          </h2>
          <p className="text-sm text-slate-400 mt-2">From the first corner to the open highway — your journey starts here.</p>
        </div>
        {SCROLL_SECTIONS.map((sec, idx) => (
          <ScrollSection key={sec.id} section={sec} index={idx} />
        ))}
      </section>

      {/* 5. FEATURED FLEET */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <Badge variant="superhost" size="sm" className="mb-2">EXCLUSIVE SPOTLIGHT</Badge>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
              Handpicked Premium Fleet
            </h2>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              Top-rated sports, electric, and luxury vehicles available for instant reservation.
            </p>
          </div>
          <Link to="/explore">
            <Button variant="outline" size="sm" icon={ArrowRight} iconPosition="right">
              View All
            </Button>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredCars.map(car => (
            <CarCard key={car.id} car={car} enable3DTilt={true} />
          ))}
        </div>
      </section>

      {/* 6. WHY DRIVESHARE */}
      <section className="relative bg-dark-900/50 border-y border-white/10 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16">
            <Badge variant="cyan" size="sm" className="mb-2">THE DRIVESHARE ADVANTAGE</Badge>
            <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-display">
              Mobility Reimagined from the Ground Up
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                color: 'cyan',
                title: '₹50 Lakh Insurance Shield',
                body: 'Every booking includes bumper-to-bumper insurance with zero-liability options and 24/7 roadside assistance.'
              },
              {
                icon: Award,
                color: 'indigo',
                title: '100% Verified Superhosts',
                body: 'All car owners undergo strict background verification. Vehicles are pre-inspected and delivered in showroom condition.'
              },
              {
                icon: Zap,
                color: 'emerald',
                title: 'Instant Digital Pickup',
                body: 'Skip rental counters entirely. Unlock your vehicle via app or doorstep delivery with scannable QR boarding pass.'
              },
            ].map(({ icon: Icon, color, title, body }) => (
              <div
                key={title}
                className={`p-6 rounded-2xl bg-dark-950/70 border border-white/10 backdrop-blur-xl group hover:border-${color}-500/40 transition-all`}
              >
                <div className={`w-12 h-12 rounded-xl bg-${color}-500/10 border border-${color}-500/30 text-${color}-400 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform`}>
                  <Icon className="w-6 h-6" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. HOST EARNINGS ESTIMATOR */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-3xl bg-gradient-to-r from-dark-900 via-dark-850 to-dark-900 border border-white/15 p-8 sm:p-12 shadow-2xl">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-6">
              <Badge variant="emerald" size="sm">HOST & EARN</Badge>
              <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-display">
                Turn your parked car into an income generator.
              </h2>

              <div className="space-y-4 pt-2">
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1.5">
                    <span>Days Rented / Month: <strong className="text-white">{estDays} days</strong></span>
                  </div>
                  <input type="range" min="4" max="24" value={estDays} onChange={(e) => setEstDays(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
                </div>
                <div>
                  <div className="flex justify-between text-xs font-semibold text-slate-300 mb-1.5">
                    <span>Daily Rate: <strong className="text-white">₹{estDailyRate.toLocaleString('en-IN')}</strong></span>
                  </div>
                  <input type="range" min="3500" max="35000" step="1000" value={estDailyRate} onChange={(e) => setEstDailyRate(Number(e.target.value))} className="w-full accent-emerald-400 cursor-pointer" />
                </div>
              </div>

              <Link to="/become-host">
                <Button variant="success" size="lg" icon={ArrowRight} iconPosition="right">Start Hosting Today</Button>
              </Link>
            </div>

            <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl bg-dark-950/80 border border-emerald-500/30 text-center">
              <span className="text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest block mb-2">Estimated Annual Earnings</span>
              <div className="text-3xl sm:text-5xl font-black text-white font-display tracking-tight my-3">
                ₹{annualEarnings.toLocaleString('en-IN')}
              </div>
              <p className="text-xs text-slate-400 mb-6">
                Based on {estDays} days/month at ₹{estDailyRate.toLocaleString('en-IN')}/day after 15% platform fee.
              </p>
              <div className="space-y-2 text-left text-xs text-slate-300 border-t border-white/10 pt-4">
                {['Automatic weekly direct bank payouts', 'Full guest screening & DL verification', '₹50 Lakh vehicle coverage included'].map(t => (
                  <div key={t} className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>{t}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CITIES */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <Badge variant="cyan" size="sm" className="mb-2">ACROSS INDIA</Badge>
          <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight font-display">
            Available in Major Metros & Tourist Hubs
          </h2>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-3">
          {CITIES.map(city => (
            <button key={city} onClick={() => handleCityClick(city)}
              className="p-3.5 rounded-xl bg-dark-900/60 border border-white/10 hover:border-cyan-500/40 hover:bg-dark-850 transition-all text-center group">
              <span className="text-xs font-bold text-white group-hover:text-cyan-300 block">{city}</span>
              <span className="text-[10px] text-slate-400 mt-0.5 block">Rent in {city}</span>
            </button>
          ))}
        </div>
      </section>
    </div>
  );
}

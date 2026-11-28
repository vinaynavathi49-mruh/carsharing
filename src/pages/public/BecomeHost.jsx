import React, { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence, animate } from 'framer-motion';
import { useAuth } from '../../context/AuthContext';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import Button from '../../components/common/Button';
import {
  ShieldCheck,
  Users,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
} from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

const ACCENT_TEXT = 'asset that pays you.';

function AnimatedNumber({ value }) {
  const [display, setDisplay] = useState(value);
  const prev = useRef(value);

  useEffect(() => {
    const controls = animate(prev.current, value, {
      duration: 0.6,
      ease: EASE,
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    prev.current = value;
    return () => controls.stop();
  }, [value]);

  return <>{display.toLocaleString('en-IN')}</>;
}

export default function BecomeHost() {
  const { switchRole } = useAuth();
  const navigate = useNavigate();

  const [carType, setCarType] = useState('Luxury'); // Luxury, Supercar, SUV, Electric, Standard
  const [daysPerMonth, setDaysPerMonth] = useState(14);

  const ratesByType = {
    Supercar: 26000,
    Luxury: 18000,
    SUV: 12000,
    Electric: 15000,
    Standard: 6500
  };

  const currentRate = ratesByType[carType] || 15000;
  const annualHostEarnings = Math.round(daysPerMonth * currentRate * 12 * 0.85);

  const handleStartListing = () => {
    switchRole('host');
    navigate('/host/add-car');
  };

  const headlineWords = 'Turn your car into an asset that pays you.'.split(' ');
  const accentStart = headlineWords.indexOf(ACCENT_TEXT.split(' ')[0]);

  const sliderPct = ((daysPerMonth - 1) / (30 - 1)) * 100;

  const benefits = [
    { label: 'Zero Listing Fees' },
    { label: '24/7 Concierge Support' },
    { label: 'Weekly Direct Payouts' },
  ];

  return (
    <div className="pb-20 sm:pb-28 bg-noise">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left — value proposition */}
          <div className="lg:col-span-7 space-y-7">
            <Reveal>
              {/* glowing glass pill tag */}
              <span className="inline-flex items-center gap-2 bg-amber-500/10 border border-amber-500/30 text-amber-400 font-mono text-xs tracking-widest px-3 py-1 rounded-full shadow-[0_0_20px_rgba(245,158,11,0.15)]">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
                Host With Confidence
              </span>

              {/* staggered headline */}
              <motion.h1
                className="display text-4xl sm:text-5xl lg:text-6xl text-neutral-900 dark:text-white tracking-tight leading-[1.05] mt-6"
                initial="hidden"
                animate="visible"
                variants={{
                  hidden: {},
                  visible: { transition: { staggerChildren: 0.08 } },
                }}
              >
                {headlineWords.map((word, i) => {
                  const isAccent = i >= accentStart;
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
                          visible: {
                            y: '0%',
                            opacity: 1,
                            transition: { duration: 0.8, ease: EASE },
                          },
                        }}
                      >
                        {word}
                        {i < headlineWords.length - 1 ? '\u00A0' : ''}
                      </motion.span>
                    </span>
                  );
                })}
              </motion.h1>

              <p className="text-sm sm:text-lg text-neutral-600 dark:text-slate-400 leading-relaxed max-w-xl mt-6">
                Offset car loans, insurance, and maintenance costs by sharing your vehicle with vetted, trustworthy drivers when you aren't using it.
              </p>
            </Reveal>

            {/* CTAs */}
            <Reveal delay={0.1}>
              <div className="flex flex-wrap items-center gap-4 pt-1">
                <Button
                  size="lg"
                  icon={ArrowRight}
                  iconPosition="right"
                  onClick={handleStartListing}
                  className="bg-gradient-to-r from-amber-500 to-amber-600 text-dark-950 hover:from-amber-400 hover:to-amber-500 hover:shadow-[0_0_25px_rgba(245,158,11,0.4)] shadow-lg shadow-amber-950/40 focus:ring-amber-500"
                >
                  List Your Car Now
                </Button>
                <Link to="/how-it-works">
                  <Button
                    variant="outline"
                    size="lg"
                    className="border-neutral-300 dark:border-white/20 text-neutral-900 dark:text-white hover:bg-black/5 dark:hover:bg-white/10 hover:border-neutral-500 dark:hover:border-white/40 shadow-glass"
                  >
                    Learn About Protection
                  </Button>
                </Link>
              </div>
            </Reveal>

            {/* benefit badges */}
            <Reveal delay={0.15}>
              <div className="flex flex-wrap gap-2.5 pt-2">
                {benefits.map((b) => (
                  <span
                    key={b.label}
                    className="inline-flex items-center gap-2 py-2 pl-3 pr-4 rounded-full bg-white/80 dark:bg-dark-900/60 border border-neutral-200 dark:border-white/[0.07] backdrop-blur-md shadow-glass"
                  >
                    <span className="relative flex h-2 w-2">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-400" />
                    </span>
                    <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-neutral-700 dark:text-slate-300">
                      {b.label}
                    </span>
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Right — cinematic earnings calculator */}
          <div className="lg:col-span-5">
            <Reveal delay={0.1}>
              <div className="relative overflow-hidden rounded-3xl backdrop-blur-xl bg-neutral-900/80 border border-white/10 p-7 sm:p-8 shadow-2xl">
                {/* ambient glow */}
                <div
                  aria-hidden
                  className="absolute -top-10 -right-10 w-60 h-60 bg-amber-500/10 blur-3xl rounded-full pointer-events-none"
                />
                <div className="relative space-y-6">
                  <div className="flex items-center justify-between pb-5 border-b border-white/[0.07]">
                    <div className="flex items-center gap-3">
                      <span className="w-8 h-8 rounded-lg bg-amber-500/10 border border-amber-500/25 text-amber-400 flex items-center justify-center">
                        <TrendingUp className="w-4 h-4" />
                      </span>
                      <span className="kicker text-slate-300">Earnings Calculator</span>
                    </div>
                    <span className="inline-flex items-center rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 px-2.5 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.16em]">
                      85% Payout
                    </span>
                  </div>

                  {/* category selector with sliding indicator */}
                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 block mb-3">
                      Select Your Car Category
                    </label>
                    <div className="relative grid grid-cols-5 gap-1.5 p-1.5 rounded-2xl bg-dark-950/60 border border-white/[0.07]">
                      {['Luxury', 'Supercar', 'SUV', 'Electric', 'Standard'].map((type) => (
                        <button
                          key={type}
                          onClick={() => setCarType(type)}
                          className="relative z-10 py-2.5 px-1 rounded-xl text-[11px] font-bold uppercase tracking-wide transition-colors duration-300"
                        >
                          {carType === type ? (
                            <motion.span
                              layoutId="activeCategory"
                              className="absolute inset-0 z-0 rounded-xl bg-gradient-to-br from-amber-500 to-amber-600 shadow-[0_0_18px_rgba(245,158,11,0.45)]"
                              transition={{ duration: 0.4, ease: EASE }}
                            />
                          ) : null}
                          <span className={`relative z-10 transition-colors duration-300 ${carType === type ? 'text-dark-950 font-extrabold' : 'text-slate-400 hover:text-white'}`}>
                            {type}
                          </span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* days slider */}
                  <div>
                    <div className="flex justify-between items-baseline text-xs font-bold text-slate-300 mb-2">
                      <span>Days shared per month:</span>
                      <span className="font-mono font-black text-amber-400 tracking-widest">
                        {daysPerMonth} Days
                      </span>
                    </div>
                    <input
                      type="range"
                      min="1"
                      max="30"
                      value={daysPerMonth}
                      onChange={(e) => setDaysPerMonth(Number(e.target.value))}
                      className="w-full cursor-pointer"
                      style={{
                        background: `linear-gradient(to right, #f59e0b ${sliderPct}%, rgba(255,255,255,0.12) ${sliderPct}%)`,
                        accentColor: '#f59e0b',
                      }}
                    />
                  </div>

                  {/* animated revenue counter */}
                  <div className="rounded-2xl bg-dark-950/60 border border-amber-500/20 p-6 text-center relative overflow-hidden">
                    <div
                      aria-hidden
                      className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-amber-500/50 to-transparent"
                    />
                    <span className="kicker text-slate-400 block">Estimated Net Annual Take-Home</span>
                    <div className="text-4xl md:text-5xl font-black text-white font-mono my-3">
                      <AnimatePresence mode="wait">
                        <motion.span
                          key={`${carType}-${daysPerMonth}`}
                          initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
                          animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                          exit={{ opacity: 0, y: -12, filter: 'blur(4px)' }}
                          transition={{ duration: 0.35, ease: EASE }}
                          className="inline-block"
                        >
                          ₹<AnimatedNumber value={annualHostEarnings} />
                        </motion.span>
                      </AnimatePresence>
                    </div>
                    <span className="text-[11px] text-emerald-400 font-medium block">
                      ~₹{Math.round(annualHostEarnings / 12).toLocaleString('en-IN')} / month average
                    </span>
                  </div>

                  {/* trust seal */}
                  <div className="space-y-2.5 border-t border-white/[0.07] pt-5">
                    <div className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.6)] shrink-0" />
                      Full guest screening & verified driving history
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.6)] shrink-0" />
                      Superhost status & featured placement
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-300">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 drop-shadow-[0_0_6px_rgba(52,211,153,0.6)] shrink-0" />
                      Zero hidden deductions, paid every Tuesday
                    </div>
                  </div>

                  <Button
                    variant="primary"
                    size="lg"
                    className="w-full font-bold"
                    icon={ArrowRight}
                    iconPosition="right"
                    onClick={handleStartListing}
                  >
                    Start Listing Wizard
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Host Protection Pillars */}
      <section className="mt-24 sm:mt-32">
        <div className="max-w-7xl mx-auto px-5 sm:px-8">
          <SectionHeading
            kicker="Protection Pillars"
            title="Host With"
            titleAccent="Confidence."
            description="Insurance, screening, and payouts engineered to make hosting completely worry-free."
            className="mb-14"
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-6">
            {[
              {
                icon: ShieldCheck,
                iconWrap: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400',
                index: '01',
                title: '₹50 Lakh Vehicle Insurance',
                body: 'Every booking is fully covered by our comprehensive insurance policy. Your personal car insurance is never impacted in case of any incident.'
              },
              {
                icon: Users,
                iconWrap: 'bg-cyan-500/10 border-cyan-500/30 text-cyan-400',
                index: '02',
                title: 'Rigorous Guest Screening',
                body: 'Guests are verified with biometric Govt ID check and driving history before booking. You always have the final say on who drives your car.'
              },
              {
                icon: TrendingUp,
                iconWrap: 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400',
                index: '03',
                title: 'Weekly Direct Payouts',
                body: 'Earnings are deposited straight into your bank account every single week with zero hidden deductions.'
              }
            ].map((pillar, i) => {
              const Icon = pillar.icon;
              return (
                <Reveal key={pillar.index} delay={i * 0.1} className="h-full">
                  <div className="group relative h-full p-7 rounded-2xl glass-card overflow-hidden transition-all duration-500 hover:border-amber-500/30 hover:-translate-y-1">
                    <span className="display absolute top-6 right-6 text-4xl font-black text-neutral-900/[0.06] dark:text-white/[0.06] group-hover:text-amber-500/20 transition-colors duration-500">
                      {pillar.index}
                    </span>
                    <div className={`w-12 h-12 rounded-xl border flex items-center justify-center mb-5 transition-transform duration-500 group-hover:scale-110 ${pillar.iconWrap}`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="display text-lg text-neutral-900 dark:text-white mb-3">{pillar.title}</h3>
                    <p className="text-sm text-neutral-600 dark:text-slate-400 leading-relaxed">{pillar.body}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
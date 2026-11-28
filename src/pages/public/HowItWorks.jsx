import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/common/Button';
import SectionHeading, { Kicker } from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import { Sparkles, TrendingUp, Zap, ArrowRight, Compass } from 'lucide-react';

const EASE = [0.16, 1, 0.3, 1];

const GUEST_CARDS = [
  {
    code: '01 // SELECTION',
    title: 'Choose Your Fleet',
    text: 'Select from an exclusive, vetted fleet of high-performance supercars and luxury SUVs.',
    image: 'https://images.unsplash.com/photo-1542282088-72c9c27ed0cd?auto=format&fit=crop&w=1400&q=80',
  },
  {
    code: '02 // ACCESS',
    title: 'Seamless Unlock',
    text: 'Verify your identity digitally and unlock your machine directly via contactless keyless entry.',
    image: 'https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?auto=format&fit=crop&w=1400&q=80',
  },
  {
    code: '03 // DRIVE',
    title: 'Thrill On Demand',
    text: 'Enjoy unlimited performance with comprehensive insurance and 24/7 VIP road assistance.',
    image: 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1400&q=80',
  },
];

const HOST_CARDS = [
  {
    code: '01 // LISTING',
    title: 'List Your Asset',
    text: 'Set your own custom schedule, daily rates, and instant booking preferences.',
    image: 'https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1400&q=80',
  },
  {
    code: '02 // VERIFICATION',
    title: 'Vetted Drivers Only',
    text: 'Every guest passes strict identity, criminal background, and driving history checks.',
    image: 'https://images.unsplash.com/photo-1560958089-b8a1929cea89?auto=format&fit=crop&w=1400&q=80',
  },
  {
    code: '03 // REVENUE',
    title: 'Passive Yield',
    text: 'Receive direct automated payouts after every trip with up to $2M in liability coverage.',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?auto=format&fit=crop&w=1400&q=80',
  },
];

const gridVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.15 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: EASE },
  },
};

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState('guest'); // guest, host
  const [openFaq, setOpenFaq] = useState(null);

  const cards = activeTab === 'guest' ? GUEST_CARDS : HOST_CARDS;

  const faqs = [
    {
      q: "What are the age and license requirements to rent a car?",
      a: "Guests must be at least 21 years old (25 for high-performance supercars) and hold a valid permanent Indian Driving License or International Driving Permit."
    },
    {
      q: "How does the ₹50 Lakh Insurance Policy work?",
      a: "All active DriveShare trips include comprehensive accidental, collision, and third-party liability coverage backed by leading Indian insurers. You can choose Standard protection or Premium Zero-Deductible protection."
    },
    {
      q: "When and how are host earnings paid out?",
      a: "Host earnings are transferred directly to your registered bank account every Tuesday for all trips completed during the preceding week."
    },
    {
      q: "Can I cancel a booking if my plans change?",
      a: "Yes! Bookings can be cancelled for a 100% full refund up to 24 hours before your scheduled trip start time."
    }
  ];

  return (
    <div className="pb-20 sm:pb-28 bg-noise">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24">
        <div className="text-center max-w-3xl mx-auto space-y-7">
          <Reveal>
            <Kicker className="text-cyan-400 block mb-4">How DriveShare Works</Kicker>
            <h1 className="display text-4xl sm:text-5xl lg:text-6xl text-neutral-900 dark:text-white tracking-tight leading-[1.03]">
              Premium Car Sharing,{' '}
              <span className="gradient-text-accent">Made Simple.</span>
            </h1>
            <p className="text-sm sm:text-base text-neutral-600 dark:text-slate-400 leading-relaxed mt-6">
              Whether you want to drive extraordinary vehicles or earn substantial revenue from your parked car, DriveShare makes mobility effortless.
            </p>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="inline-flex p-1.5 rounded-full glass-panel mt-9">
              <button
                onClick={() => setActiveTab('guest')}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === 'guest'
                    ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                    : 'text-neutral-500 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                For Guests (Renting)
              </button>
              <button
                onClick={() => setActiveTab('host')}
                className={`px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-300 ${
                  activeTab === 'host'
                    ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                    : 'text-neutral-500 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-white'
                }`}
              >
                For Car Owners (Hosts)
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Cinematic 3-card film canvas */}
      <section className="max-w-7xl mx-auto px-6 mt-12">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
            variants={gridVariants}
            initial="hidden"
            animate="visible"
            exit={{ opacity: 0, transition: { duration: 0.25, ease: 'easeIn' } }}
          >
            {cards.map((card, i) => (
              <motion.article
                key={`${activeTab}-${i}`}
                variants={cardVariants}
                className="group relative overflow-hidden rounded-2xl border border-neutral-200 dark:border-white/10 bg-white/70 dark:bg-neutral-900/60 backdrop-blur-md transition-all duration-500 hover:border-amber-500/50 hover:-translate-y-1"
              >
                {/* Film still */}
                <div className="relative aspect-[16/10] overflow-hidden">
                  <img
                    src={card.image}
                    alt={card.title}
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover object-center transition-transform duration-700 ease-smooth group-hover:scale-105"
                  />
                  {/* dark vignette overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-dark-950/20 to-black/40 pointer-events-none" />
                  {/* gold frame accent */}
                  <span className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-amber-500/0 via-amber-500/60 to-amber-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                {/* Glass body */}
                <div className="p-6 sm:p-7">
                  <span className="inline-flex items-center gap-2 font-mono text-[11px] font-bold tracking-[0.2em] text-amber-400">
                    <span className="w-8 h-px bg-amber-400/70" />
                    [ {card.code} ]
                  </span>
                  <h3 className="text-xl font-bold text-neutral-900 dark:text-white mt-3.5">{card.title}</h3>
                  <p className="text-neutral-600 dark:text-neutral-400 text-sm leading-relaxed mt-2">{card.text}</p>
                </div>
              </motion.article>
            ))}
          </motion.div>
        </AnimatePresence>
      </section>

      {/* Trust & Guarantee Banner */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-24 sm:mt-32">
        <div className="relative overflow-hidden rounded-3xl border border-white/[0.09] bg-gradient-to-br from-dark-900 via-dark-925 to-dark-950 p-8 sm:p-14 shadow-card">
          <div className="absolute -top-32 -right-24 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

          <div className="relative grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-4">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-emerald-400">
                <Sparkles className="w-3.5 h-3.5" /> Confidence Guaranteed
              </span>
              <h2 className="display text-3xl sm:text-4xl text-white tracking-tight leading-[1.05]">
                Ready to experience the future of car sharing?
              </h2>
              <p className="text-sm text-slate-400 max-w-xl leading-relaxed">
                Join over 25,000+ drivers and car enthusiasts experiencing curated mobility across India.
              </p>
            </div>

            <div className="lg:col-span-5 flex flex-col items-start lg:items-end gap-8">
              <div className="flex flex-col sm:flex-row items-center gap-3">
                <Link to="/explore">
                  <Button variant="primary" size="lg" icon={Compass}>
                    Explore Fleet
                  </Button>
                </Link>
                <Link to="/become-host">
                  <Button variant="outline" size="lg" icon={ArrowRight} iconPosition="right">
                    Become a Host
                  </Button>
                </Link>
              </div>
              <div className="flex flex-wrap items-center gap-6 text-xs text-slate-400">
                <span className="inline-flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-emerald-400" /> Weekly host payouts
                </span>
                <span className="inline-flex items-center gap-2">
                  <Zap className="w-4 h-4 text-cyan-400" /> Instant digital pickup
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="max-w-3xl mx-auto px-5 sm:px-8 mt-24 sm:mt-32">
        <SectionHeading
          align="center"
          kicker="FAQ"
          title="Frequently Asked"
          titleAccent="Questions."
          className="mb-12"
        />

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-xl glass-card overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 text-sm font-bold text-neutral-900 dark:text-white hover:text-cyan-600 dark:hover:text-cyan-300 transition-colors"
                >
                  <span className="leading-relaxed">{faq.q}</span>
                  <span className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}>
                    <svg className="w-4 h-4 text-cyan-400 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </span>
                </button>
                {isOpen && (
                  <div className="px-5 pb-5 text-sm text-neutral-600 dark:text-slate-400 leading-relaxed border-t border-neutral-200 dark:border-white/[0.07] pt-4">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
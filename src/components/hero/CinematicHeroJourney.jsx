import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { useScrollScene } from '../../hooks/useScrollScene';
import VehicleScene from '../3d/VehicleScene';
import Button from '../common/Button';
import Badge from '../common/Badge';
import {
  Compass,
  KeyRound,
  Flame,
  Zap,
  Shield,
  Crown,
  ChevronDown,
  Sparkles,
  Sliders,
  RotateCw,
  Gauge
} from 'lucide-react';

const VEHICLES = [
  { id: 'supercar', name: 'Supercar Coupe', color: '#00F0FF', icon: Flame, tag: 'Twin-Turbo V8' },
  { id: 'electric', name: 'Electric Hyper-GT', color: '#38BDF8', icon: Zap, tag: '637 HP Dual-Motor' },
  { id: 'sedan', name: 'Luxury S-Class', color: '#818CF8', icon: Crown, tag: 'Executive Comfort' },
  { id: 'suv', name: 'Off-Road 4x4 Titan', color: '#10B981', icon: Shield, tag: 'All-Terrain 4WD' }
];

export default function CinematicHeroJourney({ onSearchSubmit }) {
  const containerRef = useRef(null);
  const { scrollProgress, activeAct, actProgress } = useScrollScene(containerRef);

  const [selectedVehicle, setSelectedVehicle] = useState(VEHICLES[0]);
  const [manualDrift, setManualDrift] = useState(false);
  const [manualThrottle, setManualThrottle] = useState(1.0);

  const actsContent = [
    {
      act: 1,
      badge: "ACT 01 • THE ARRIVAL",
      heading: "Your journey.\nYour car.\nYour choice.",
      subheading: "Rent exceptional supercars, luxury sedans, and electric vehicles from verified local hosts.",
      primaryCta: "Explore Cars",
      primaryHref: "/explore",
      secondaryCta: "List Your Car",
      secondaryHref: "/become-host"
    },
    {
      act: 2,
      badge: "ACT 02 • PRECISION CORNERING",
      heading: "Choose from exceptional\ncars near you.",
      subheading: "Available across Bengaluru, Mumbai, Delhi NCR, Goa, Hyderabad, Pune, and Chennai.",
      primaryCta: "Find Cars Near Me",
      primaryHref: "/explore"
    },
    {
      act: 3,
      badge: "ACT 03 • CONTROLLED POWER DRIFT",
      heading: "Book in a few clicks.\nBacked by ₹50L Shield.",
      subheading: "Every trip includes comprehensive insurance, zero-deductible options, and 24/7 roadside assistance.",
      primaryCta: "View Protection Plan",
      primaryHref: "/how-it-works"
    },
    {
      act: 4,
      badge: "ACT 04 • HIGH-VELOCITY FREEDOM",
      heading: "Instant digital pickup.\nZero counter queues.",
      subheading: "Unlock your vehicle seamlessly with our digital boarding pass QR ticket at doorstep or hub.",
      primaryCta: "How DriveShare Works",
      primaryHref: "/how-it-works"
    },
    {
      act: 5,
      badge: "ACT 05 • THE NATIONAL FLEET",
      heading: "Your road.\nYour choice.",
      subheading: "2,500+ curated luxury and performance cars ready for your next adventure.",
      primaryCta: "Browse Full Fleet",
      primaryHref: "/explore"
    }
  ];

  const currentContent = actsContent[activeAct - 1] || actsContent[0];

  return (
    <div ref={containerRef} className="relative h-[450vh] bg-dark-950">
      {/* Sticky Cinematic Screen Viewport */}
      <div className="sticky top-0 h-screen w-full overflow-hidden flex flex-col justify-between">
        {/* Full-screen 3D Moving Vehicle Canvas */}
        <div className="absolute inset-0 z-0 pointer-events-auto">
          <VehicleScene
            activeAct={activeAct}
            actProgress={actProgress}
            vehicleType={selectedVehicle.id}
            carColor={selectedVehicle.color}
            manualThrottle={manualThrottle}
            isDriftMode={manualDrift}
          />
        </div>

        {/* Ambient Dark Gradient Overlays for Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/90 via-dark-950/40 to-transparent pointer-events-none z-10" />
        <div className="absolute bottom-0 inset-x-0 h-32 bg-gradient-to-t from-dark-950 via-dark-950/60 to-transparent pointer-events-none z-10" />

        {/* Top Floating Controls Bar: Vehicle Switcher & Drift Trigger */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-24 flex items-center justify-between pointer-events-none">
          {/* Vehicle Switcher */}
          <div className="flex items-center gap-2 p-1.5 rounded-2xl bg-dark-900/80 border border-white/10 backdrop-blur-xl pointer-events-auto shadow-2xl">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-2 hidden sm:inline">
              Select Ride:
            </span>
            {VEHICLES.map((v) => {
              const Icon = v.icon;
              const isSelected = selectedVehicle.id === v.id;
              return (
                <button
                  key={v.id}
                  onClick={() => setSelectedVehicle(v)}
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                    isSelected
                      ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                  title={v.name}
                >
                  <Icon className="w-3.5 h-3.5" />
                  <span className="hidden md:inline">{v.name}</span>
                </button>
              );
            })}
          </div>

          {/* Interactive Drift Mode Toggle */}
          <div className="flex items-center gap-2 pointer-events-auto">
            <button
              onClick={() => setManualDrift(!manualDrift)}
              className={`flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border backdrop-blur-xl text-xs font-bold transition-all ${
                manualDrift
                  ? 'bg-rose-500 text-white border-rose-400 shadow-glow-cyan animate-pulse'
                  : 'bg-dark-900/80 border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40'
              }`}
            >
              <Flame className="w-3.5 h-3.5 text-amber-400" />
              <span>{manualDrift ? 'DRIFT MODE ENGAGED!' : 'Test Drift'}</span>
            </button>
          </div>
        </div>

        {/* Center-Left Narrative Storytelling Typography */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full my-auto pointer-events-none">
          <div className="max-w-xl space-y-6 pointer-events-auto">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeAct}
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5, ease: 'easeOut' }}
                className="space-y-4"
              >
                <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-cyan-500/10 border border-cyan-500/30 backdrop-blur-md">
                  <Sparkles className="w-3 h-3 text-cyan-400" />
                  <span className="text-[11px] font-bold text-cyan-300 tracking-wider font-mono">
                    {currentContent.badge}
                  </span>
                </div>

                <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white font-display tracking-tight leading-[1.08] whitespace-pre-line">
                  {currentContent.heading}
                </h2>

                <p className="text-sm sm:text-base text-slate-300 leading-relaxed font-normal">
                  {currentContent.subheading}
                </p>

                {/* CTAs */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <Link to={currentContent.primaryHref}>
                    <Button variant="primary" size="lg" icon={Compass} className="shadow-glow-cyan font-bold">
                      {currentContent.primaryCta}
                    </Button>
                  </Link>

                  {currentContent.secondaryCta && (
                    <Link to={currentContent.secondaryHref}>
                      <Button variant="secondary" size="lg" icon={KeyRound}>
                        {currentContent.secondaryCta}
                      </Button>
                    </Link>
                  )}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Bottom Bar: Scroll Indicator & 5 Acts Timeline Progress */}
        <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pb-8 flex items-center justify-between pointer-events-none">
          {/* Scroll Down Prompt */}
          <div className="flex items-center gap-2 text-xs font-mono text-slate-400 bg-dark-900/70 px-3.5 py-1.5 rounded-full border border-white/10 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
            <span>Scroll down to drive through the journey</span>
            <ChevronDown className="w-3.5 h-3.5 animate-bounce text-cyan-400" />
          </div>

          {/* 5 Acts Timeline Progress Dots */}
          <div className="flex items-center gap-2 p-2 rounded-full bg-dark-900/80 border border-white/10 backdrop-blur-xl pointer-events-auto">
            {[1, 2, 3, 4, 5].map((actNum) => {
              const isActive = activeAct === actNum;
              return (
                <div
                  key={actNum}
                  className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[10px] font-mono font-bold transition-all ${
                    isActive
                      ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                      : 'text-slate-400'
                  }`}
                >
                  <span>0{actNum}</span>
                  {isActive && <span className="w-1.5 h-1.5 rounded-full bg-dark-950 animate-pulse" />}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

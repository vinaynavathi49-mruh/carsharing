import React, { useState } from 'react';
import { useCars } from '../../context/CarContext';
import { CATEGORIES } from '../../data/mockCars';
import CarGrid from '../../components/car/CarGrid';
import FilterPanel from '../../components/car/FilterPanel';
import Drawer from '../../components/common/Drawer';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import {
  SlidersHorizontal,
  ArrowUpDown,
  RotateCcw,
  Sun,
  CloudLightning,
  Crown,
  Briefcase,
  Heart,
  Users,
  Map,
  Building2,
  ChevronDown,
} from 'lucide-react';

const MOOD_MAP = {
  escape: null,
  thrill: 'Supercar',
  luxury: 'Luxury',
  business: 'Luxury',
  date: 'Performance',
  family: 'SUV',
  adventure: 'Off-Road',
  city: 'Electric',
};

const MOODS = [
  { id: 'escape', label: 'Escape', icon: Sun },
  { id: 'thrill', label: 'Thrill', icon: CloudLightning },
  { id: 'luxury', label: 'Luxury', icon: Crown },
  { id: 'business', label: 'Business', icon: Briefcase },
  { id: 'date', label: 'Date Night', icon: Heart },
  { id: 'family', label: 'Family', icon: Users },
  { id: 'adventure', label: 'Adventure', icon: Map },
  { id: 'city', label: 'City', icon: Building2 },
];

export default function ExploreCars() {
  const { filteredCars, filters, setFilters, resetFilters } = useCars();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const handleCategorySelect = (catId) => {
    setFilters(prev => ({ ...prev, category: catId }));
  };

  const handleMoodSelect = (moodId) => {
    const mapped = MOOD_MAP[moodId];
    setFilters(prev => ({ ...prev, category: mapped || 'all' }));
    document.getElementById('fleet-results')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleSortChange = (e) => {
    setFilters(prev => ({ ...prev, sortBy: e.target.value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-20 bg-noise">
      {/* ── Editorial header ─────────────────────────────────── */}
      <SectionHeading
        kicker="The Fleet"
        title="Find Your Next"
        titleAccent="Drive."
        description={`Showing this page: ${filteredCars.length} vehicles in ${filters.city} matching your preferences.`}
        className="mt-16 sm:mt-20"
      />

      {/* ── Mood discovery ───────────────────────────────────── */}
      <section className="mt-14">
        <div className="flex items-end justify-between gap-4 mb-6">
          <div>
            <span className="kicker text-cyan-400 block mb-2">What's The Drive?</span>
            <h3 className="display text-xl sm:text-2xl text-white tracking-tight">
              Start with a feeling.
            </h3>
          </div>
          <span className="hidden sm:block text-xs text-slate-500 font-mono uppercase tracking-wider">
            Pick a mood → we pick the fleet
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
          {MOODS.map(({ id, label, icon: Icon }, i) => {
            const active = filters.category === (MOOD_MAP[id] || 'all');
            return (
              <Reveal key={id} delay={i * 0.04} y={14}>
                <button
                  onClick={() => handleMoodSelect(id)}
                  className={`group w-full flex flex-col items-center gap-2.5 px-3 py-4 rounded-xl border transition-all duration-500 ${
                    active
                      ? 'bg-cyan-500/[0.08] border-cyan-500/40 text-cyan-300'
                      : 'bg-dark-900/40 border-white/[0.07] text-slate-400 hover:text-white hover:border-white/20'
                  }`}
                >
                  <span className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-500 ${
                    active
                      ? 'bg-cyan-500/15 text-cyan-300'
                      : 'bg-white/[0.04] text-slate-500 group-hover:text-cyan-300'
                  }`}>
                    <Icon className="w-4 h-4" />
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-[0.12em]">
                    {label}
                  </span>
                </button>
              </Reveal>
            );
          })}
        </div>
      </section>

      {/* ── Category pills ───────────────────────────────────── */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pt-3 pb-2 mt-10">
        {CATEGORIES.map(cat => {
          const isActive = filters.category === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className={`px-4 py-2 rounded-full text-[11px] font-bold uppercase tracking-[0.12em] whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                  : 'bg-dark-900/80 border border-white/10 text-slate-300 hover:text-white hover:border-white/25'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* ── Toolbar ──────────────────────────────────────────── */}
      <div className="flex items-center justify-between gap-3 mt-8 pb-6 border-b border-white/[0.07]">
        <button
          onClick={() => setMobileFilterOpen(true)}
          className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-full bg-dark-900 border border-white/10 text-[11px] font-bold uppercase tracking-wider text-white hover:border-cyan-500/40"
        >
          <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
          Filters
        </button>

        <div className="hidden lg:flex items-center gap-2 text-xs text-slate-400">
          <span className="kicker text-slate-500">Curated results</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={resetFilters}
            className="flex items-center gap-1.5 px-3 py-2 rounded-full text-[11px] font-semibold text-slate-400 hover:text-white transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Reset</span>
          </button>

          <div className="flex items-center gap-1.5 p-1.5 rounded-full bg-dark-900 border border-white/10 text-xs text-white">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 ml-1" />
            <select
              value={filters.sortBy}
              onChange={handleSortChange}
              className="bg-transparent text-[11px] font-bold text-white focus:outline-none cursor-pointer pr-2"
            >
              <option value="recommended" className="bg-dark-900">Recommended</option>
              <option value="price_asc" className="bg-dark-900">Price: Low to High</option>
              <option value="price_desc" className="bg-dark-900">Price: High to Low</option>
              <option value="rating_desc" className="bg-dark-900">Top Rated</option>
              <option value="newest" className="bg-dark-900">Newest First</option>
            </select>
            <ChevronDown className="w-3 h-3 text-slate-500 pointer-events-none -ml-1" />
          </div>
        </div>
      </div>

      {/* ── Main layout ──────────────────────────────────────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mt-8" id="fleet-results">
        <div className="hidden lg:block lg:col-span-3 rounded-2xl glass-panel p-7 sticky top-28 scroll-mt-28">
          <FilterPanel />
        </div>

        <div className="lg:col-span-9">
          <CarGrid
            cars={filteredCars}
            enable3DTilt={true}
            onResetFilters={resetFilters}
          />
        </div>
      </div>

      {/* Mobile filter drawer */}
      <Drawer
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        title="Filter the Fleet"
        position="right"
      >
        <FilterPanel isDrawer={true} onClose={() => setMobileFilterOpen(false)} />
      </Drawer>
    </div>
  );
}
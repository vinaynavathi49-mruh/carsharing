import React from 'react';
import { useCars } from '../../context/CarContext';
import { CITIES, CATEGORIES } from '../../data/mockCars';
import { SlidersHorizontal, RotateCcw, Zap, Sparkles, Star, Fuel, Gauge, Users, MapPin } from 'lucide-react';
import Button from '../common/Button';

export default function FilterPanel({ className = '', isDrawer = false, onClose }) {
  const { filters, setFilters, resetFilters } = useCars();

  const handlePriceChange = (e) => {
    const val = Number(e.target.value);
    setFilters(prev => ({
      ...prev,
      priceRange: [0, val]
    }));
  };

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Header */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-2 text-white font-bold text-sm uppercase tracking-wider">
          <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
          <span>Filters</span>
        </div>
        <button
          onClick={resetFilters}
          className="text-xs text-cyan-400 hover:text-cyan-300 flex items-center gap-1 font-semibold transition-colors"
        >
          <RotateCcw className="w-3 h-3" />
          <span>Reset</span>
        </button>
      </div>

      {/* Keyword Search */}
      <div>
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
          Search Model / Brand
        </label>
        <input
          type="text"
          placeholder="e.g. Porsche, BMW, EV, Thar..."
          value={filters.searchQuery}
          onChange={(e) => setFilters(prev => ({ ...prev, searchQuery: e.target.value }))}
          className="w-full bg-dark-950/80 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 transition-colors"
        />
      </div>

      {/* Max Price Range Slider */}
      <div>
        <div className="flex items-center justify-between mb-2">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
            Max Daily Rate
          </label>
          <span className="text-xs font-mono font-bold text-cyan-400">
            ₹{filters.priceRange[1].toLocaleString('en-IN')} / day
          </span>
        </div>
        <input
          type="range"
          min="5000"
          max="50000"
          step="2500"
          value={filters.priceRange[1]}
          onChange={handlePriceChange}
          className="w-full accent-cyan-400 cursor-pointer"
        />
        <div className="flex justify-between text-[10px] text-slate-500 font-mono mt-1">
          <span>₹5,000</span>
          <span>₹25,000</span>
          <span>₹50,000+</span>
        </div>
      </div>

      {/* Location / City */}
      <div>
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
          City / Hub
        </label>
        <select
          value={filters.city}
          onChange={(e) => setFilters(prev => ({ ...prev, city: e.target.value }))}
          className="w-full bg-dark-950/80 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
        >
          <option value="All Cities">All India Cities</option>
          {CITIES.map(city => (
            <option key={city} value={city}>{city}</option>
          ))}
        </select>
      </div>

      {/* Vehicle Category */}
      <div>
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
          Vehicle Class
        </label>
        <div className="grid grid-cols-2 gap-1.5">
          {CATEGORIES.map(cat => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, category: cat.id }))}
              className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition-all ${
                filters.category === cat.id
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-glow-cyan'
                  : 'bg-dark-950/60 border border-white/5 text-slate-400 hover:text-white hover:bg-white/5'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>
      </div>

      {/* Fuel Type */}
      <div>
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
          <Fuel className="w-3.5 h-3.5 text-slate-400" />
          <span>Fuel / Powertrain</span>
        </label>
        <div className="flex flex-wrap gap-1.5">
          {['All', 'Electric', 'Petrol', 'Diesel', 'Hybrid'].map(f => (
            <button
              key={f}
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, fuel: f }))}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                filters.fuel === f
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-dark-950/60 border border-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Transmission */}
      <div>
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
          <Gauge className="w-3.5 h-3.5 text-slate-400" />
          <span>Transmission</span>
        </label>
        <div className="grid grid-cols-3 gap-1.5">
          {['All', 'Automatic', 'Manual'].map(t => (
            <button
              key={t}
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, transmission: t }))}
              className={`px-2 py-1.5 rounded-lg text-xs font-semibold text-center transition-all ${
                filters.transmission === t
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-dark-950/60 border border-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Seats */}
      <div>
        <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2 flex items-center gap-1.5">
          <Users className="w-3.5 h-3.5 text-slate-400" />
          <span>Seats</span>
        </label>
        <div className="grid grid-cols-4 gap-1.5">
          {['All', '2', '4', '5', '7+'].map(s => (
            <button
              key={s}
              type="button"
              onClick={() => setFilters(prev => ({ ...prev, seats: s }))}
              className={`px-2 py-1.5 rounded-lg text-xs font-semibold text-center transition-all ${
                filters.seats === s
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'bg-dark-950/60 border border-white/5 text-slate-400 hover:text-white'
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Quick Toggles */}
      <div className="pt-4 border-t border-white/10 space-y-3">
        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-xs font-semibold text-slate-300 group-hover:text-white">
            Instant Book Only
          </span>
          <input
            type="checkbox"
            checked={filters.instantBookOnly}
            onChange={(e) => setFilters(prev => ({ ...prev, instantBookOnly: e.target.checked }))}
            className="w-4 h-4 accent-cyan-400 rounded cursor-pointer"
          />
        </label>

        <label className="flex items-center justify-between cursor-pointer group">
          <span className="text-xs font-semibold text-slate-300 group-hover:text-white">
            Superhost Listings Only
          </span>
          <input
            type="checkbox"
            checked={filters.superhostOnly}
            onChange={(e) => setFilters(prev => ({ ...prev, superhostOnly: e.target.checked }))}
            className="w-4 h-4 accent-cyan-400 rounded cursor-pointer"
          />
        </label>
      </div>

      {isDrawer && (
        <div className="pt-4">
          <Button variant="primary" size="md" className="w-full" onClick={onClose}>
            Apply Filters
          </Button>
        </div>
      )}
    </div>
  );
}

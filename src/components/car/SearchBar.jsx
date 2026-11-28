import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import { CITIES, CATEGORIES } from '../../data/mockCars';
import { MapPin, Calendar, Compass, Search } from 'lucide-react';
import Button from '../common/Button';

export default function SearchBar({ className = '', onSearchSubmit }) {
  const { filters, setFilters } = useCars();
  const navigate = useNavigate();

  const [selectedCity, setSelectedCity] = useState(filters.city || 'All Cities');
  const [selectedCategory, setSelectedCategory] = useState(filters.category || 'all');
  const [startDate, setStartDate] = useState('2026-09-01');
  const [endDate, setEndDate] = useState('2026-09-04');

  const handleSearch = (e) => {
    e.preventDefault();
    setFilters(prev => ({
      ...prev,
      city: selectedCity,
      category: selectedCategory,
    }));
    if (onSearchSubmit) {
      onSearchSubmit();
    } else {
      navigate('/explore');
    }
  };

  return (
    <form
      onSubmit={handleSearch}
      className={`w-full max-w-4xl mx-auto rounded-2xl glass-panel shadow-card p-3 sm:p-4 ${className}`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* City */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.06] dark:bg-dark-950/50 border border-neutral-200 dark:border-white/[0.08] hover:border-cyan-500/30 transition-colors">
          <div className="w-9 h-9 rounded-full bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <label className="kicker text-neutral-500 dark:text-slate-500 block">Location</label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full bg-transparent text-xs font-bold text-neutral-900 dark:text-white focus:outline-none cursor-pointer"
            >
              <option value="All Cities" className="bg-slate-50 dark:bg-dark-900 text-neutral-900 dark:text-white">All India Cities</option>
              {CITIES.map(city => (
                <option key={city} value={city} className="bg-slate-50 dark:bg-dark-900 text-neutral-900 dark:text-white">
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Start Date */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.06] dark:bg-dark-950/50 border border-neutral-200 dark:border-white/[0.08] hover:border-cyan-500/30 transition-colors">
          <div className="w-9 h-9 rounded-full bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
            <Calendar className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <label className="kicker text-neutral-500 dark:text-slate-500 block">Trip Start</label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-transparent text-xs font-bold text-neutral-900 dark:text-white focus:outline-none cursor-pointer"
            />
          </div>
        </div>

        {/* Category */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-white/[0.06] dark:bg-dark-950/50 border border-neutral-200 dark:border-white/[0.08] hover:border-cyan-500/30 transition-colors">
          <div className="w-9 h-9 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
            <Compass className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <label className="kicker text-neutral-500 dark:text-slate-500 block">Vehicle Type</label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-transparent text-xs font-bold text-neutral-900 dark:text-white focus:outline-none cursor-pointer"
            >
              {CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id} className="bg-slate-50 dark:bg-dark-900 text-neutral-900 dark:text-white">
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* CTA */}
        <div className="flex items-center">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full h-full py-3.5"
            icon={Search}
          >
            Find Cars
          </Button>
        </div>
      </div>
    </form>
  );
}
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import { CITIES, CATEGORIES } from '../../data/mockCars';
import { MapPin, Calendar, Compass, Search, ArrowRight } from 'lucide-react';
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
      className={`w-full max-w-4xl mx-auto rounded-2xl bg-dark-900/90 border border-white/15 p-3 sm:p-4 backdrop-blur-2xl shadow-2xl ${className}`}
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        {/* City Picker */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-dark-950/60 border border-white/10 hover:border-cyan-500/40 transition-colors">
          <div className="w-9 h-9 rounded-lg bg-cyan-500/10 flex items-center justify-center text-cyan-400 shrink-0">
            <MapPin className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Location / City
            </label>
            <select
              value={selectedCity}
              onChange={(e) => setSelectedCity(e.target.value)}
              className="w-full bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
            >
              <option value="All Cities" className="bg-dark-900 text-white">All India Cities</option>
              {CITIES.map(city => (
                <option key={city} value={city} className="bg-dark-900 text-white">
                  {city}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* Start Date */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-dark-950/60 border border-white/10 hover:border-cyan-500/40 transition-colors">
          <div className="w-9 h-9 rounded-lg bg-indigo-500/10 flex items-center justify-center text-indigo-400 shrink-0">
            <Calendar className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Trip Start
            </label>
            <input
              type="date"
              value={startDate}
              onChange={(e) => setStartDate(e.target.value)}
              className="w-full bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
            />
          </div>
        </div>

        {/* Vehicle Category */}
        <div className="flex items-center gap-3 p-3 rounded-xl bg-dark-950/60 border border-white/10 hover:border-cyan-500/40 transition-colors">
          <div className="w-9 h-9 rounded-lg bg-amber-500/10 flex items-center justify-center text-amber-400 shrink-0">
            <Compass className="w-4 h-4" />
          </div>
          <div className="flex-1 min-w-0">
            <label className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
              Vehicle Type
            </label>
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="w-full bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
            >
              {CATEGORIES.map(cat => (
                <option key={cat.id} value={cat.id} className="bg-dark-900 text-white">
                  {cat.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        {/* CTA Button */}
        <div className="flex items-center">
          <Button
            type="submit"
            variant="primary"
            size="lg"
            className="w-full h-full py-3.5 shadow-glow-cyan"
            icon={Search}
          >
            Find Cars
          </Button>
        </div>
      </div>
    </form>
  );
}

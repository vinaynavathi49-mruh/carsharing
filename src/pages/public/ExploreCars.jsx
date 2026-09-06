import React, { useState } from 'react';
import { useCars } from '../../context/CarContext';
import { CATEGORIES, CITIES } from '../../data/mockCars';
import CarCard from '../../components/car/CarCard';
import CarGrid from '../../components/car/CarGrid';
import FilterPanel from '../../components/car/FilterPanel';
import Drawer from '../../components/common/Drawer';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import {
  SlidersHorizontal,
  LayoutGrid,
  List,
  Sparkles,
  ArrowUpDown,
  Search,
  RotateCcw
} from 'lucide-react';

export default function ExploreCars() {
  const { filteredCars, filters, setFilters, resetFilters } = useCars();
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [viewMode, setViewMode] = useState('grid'); // grid, list

  const handleCategorySelect = (catId) => {
    setFilters(prev => ({ ...prev, category: catId }));
  };

  const handleSortChange = (e) => {
    setFilters(prev => ({ ...prev, sortBy: e.target.value }));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-8">
      {/* Top Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="cyan" size="sm" className="mb-2">DRIVESHARE FLEET</Badge>
          <h1 className="text-3xl sm:text-4xl font-black text-white tracking-tight font-display">
            Explore & Rent Cars
          </h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Showing {filteredCars.length} vehicles in {filters.city} matching your preferences
          </p>
        </div>

        {/* Quick Actions & Sorting */}
        <div className="flex items-center gap-3">
          {/* Mobile Filter Trigger */}
          <button
            onClick={() => setMobileFilterOpen(true)}
            className="lg:hidden flex items-center gap-2 px-4 py-2 rounded-xl bg-dark-900 border border-white/10 text-xs font-bold text-white hover:border-cyan-500/40"
          >
            <SlidersHorizontal className="w-4 h-4 text-cyan-400" />
            <span>Filters</span>
          </button>

          {/* Sort Dropdown */}
          <div className="flex items-center gap-2 p-1.5 rounded-xl bg-dark-900 border border-white/10 text-xs text-white">
            <ArrowUpDown className="w-3.5 h-3.5 text-slate-400 shrink-0 ml-1" />
            <select
              value={filters.sortBy}
              onChange={handleSortChange}
              className="bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer pr-2"
            >
              <option value="recommended" className="bg-dark-900">Recommended</option>
              <option value="price_asc" className="bg-dark-900">Price: Low to High</option>
              <option value="price_desc" className="bg-dark-900">Price: High to Low</option>
              <option value="rating_desc" className="bg-dark-900">Top Rated</option>
              <option value="newest" className="bg-dark-900">Newest First</option>
            </select>
          </div>
        </div>
      </div>

      {/* Horizontal Category Filter Pills */}
      <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-2">
        {CATEGORIES.map(cat => {
          const isActive = filters.category === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => handleCategorySelect(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap transition-all ${
                isActive
                  ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                  : 'bg-dark-900/80 border border-white/10 text-slate-300 hover:text-white hover:border-white/20'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>

      {/* Main Content Layout: Sidebar + Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Desktop Left Filter Panel */}
        <div className="hidden lg:block lg:col-span-3 p-6 rounded-2xl bg-dark-900/80 border border-white/10 backdrop-blur-xl sticky top-28">
          <FilterPanel />
        </div>

        {/* Cars Result Grid */}
        <div className="lg:col-span-9">
          <CarGrid
            cars={filteredCars}
            enable3DTilt={true}
            onResetFilters={resetFilters}
          />
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <Drawer
        isOpen={mobileFilterOpen}
        onClose={() => setMobileFilterOpen(false)}
        title="Filter Vehicles"
        position="right"
      >
        <FilterPanel isDrawer={true} onClose={() => setMobileFilterOpen(false)} />
      </Drawer>
    </div>
  );
}

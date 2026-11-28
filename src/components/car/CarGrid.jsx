import React from 'react';
import CarCard from './CarCard';
import { Car } from 'lucide-react';
import Button from '../common/Button';

const EDITORIAL_LAYOUT = [
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-16',
  'lg:col-span-5',
  'lg:col-span-7 lg:mt-16',
  'lg:col-span-7',
  'lg:col-span-5 lg:mt-16',
];

export default function CarGrid({
  cars = [],
  title,
  subtitle,
  enable3DTilt = true,
  onResetFilters,
  emptyMessage = "No cars match your current filters.",
  layout = 'grid', // grid | editorial
}) {
  if (cars.length === 0) {
    return (
      <div className="py-20 px-8 max-w-lg mx-auto text-center">
        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center mx-auto mb-5">
          <Car className="w-8 h-8 text-cyan-400" />
        </div>
        <h3 className="display text-2xl text-white mb-2">No Vehicles Found</h3>
        <p className="text-sm text-slate-400 mb-6">{emptyMessage}</p>
        {onResetFilters && (
          <Button variant="outline" size="sm" onClick={onResetFilters}>
            Reset All Filters
          </Button>
        )}
      </div>
    );
  }

  const heading = (title || subtitle) ? (
    <div className="mb-8 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
      <div>
        {title && (
          <h2 className="display text-2xl sm:text-3xl text-white tracking-tight">{title}</h2>
        )}
        {subtitle && (
          <p className="text-xs sm:text-sm text-slate-400 mt-1">{subtitle}</p>
        )}
      </div>
      <span className="kicker text-cyan-300 self-start sm:self-auto">
        {cars.length} {cars.length === 1 ? 'Vehicle' : 'Vehicles'}
      </span>
    </div>
  ) : null;

  if (layout === 'editorial') {
    return (
      <div>
        {heading}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {cars.map((car, i) => (
            <div key={car.id} className={EDITORIAL_LAYOUT[i % EDITORIAL_LAYOUT.length]}>
              <CarCard car={car} enable3DTilt={enable3DTilt} />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div>
      {heading}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} enable3DTilt={enable3DTilt} />
        ))}
      </div>
    </div>
  );
}
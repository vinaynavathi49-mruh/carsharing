import React from 'react';
import CarCard from './CarCard';
import { Sparkles, Car } from 'lucide-react';
import Button from '../common/Button';

export default function CarGrid({
  cars = [],
  title,
  subtitle,
  enable3DTilt = true,
  onResetFilters,
  emptyMessage = "No cars match your current filters."
}) {
  if (cars.length === 0) {
    return (
      <div className="py-16 text-center rounded-3xl bg-dark-900/40 border border-white/10 p-8 max-w-lg mx-auto">
        <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-4">
          <Car className="w-8 h-8 text-cyan-400" />
        </div>
        <h3 className="text-lg font-bold text-white mb-2">No Vehicles Found</h3>
        <p className="text-sm text-slate-400 mb-6">{emptyMessage}</p>
        {onResetFilters && (
          <Button variant="outline" size="sm" onClick={onResetFilters}>
            Reset All Filters
          </Button>
        )}
      </div>
    );
  }

  return (
    <div>
      {(title || subtitle) && (
        <div className="mb-6 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            {title && (
              <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight font-display">
                {title}
              </h2>
            )}
            {subtitle && (
              <p className="text-xs sm:text-sm text-slate-400 mt-0.5">
                {subtitle}
              </p>
            )}
          </div>
          <span className="text-xs font-mono text-cyan-400 bg-cyan-500/10 px-2.5 py-1 rounded-full border border-cyan-500/20 self-start sm:self-auto">
            {cars.length} {cars.length === 1 ? 'Car Available' : 'Cars Available'}
          </span>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {cars.map((car) => (
          <CarCard key={car.id} car={car} enable3DTilt={enable3DTilt} />
        ))}
      </div>
    </div>
  );
}

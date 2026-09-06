import React from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import CarCard from '../../components/car/CarCard';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Heart, Compass } from 'lucide-react';

export default function SavedCars() {
  const { savedCars } = useCars();

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="rose" size="sm" className="mb-1.5">WISHLIST</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Saved Vehicles
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            {savedCars.length} {savedCars.length === 1 ? 'car' : 'cars'} saved for your upcoming journeys
          </p>
        </div>

        <Link to="/explore">
          <Button variant="primary" size="md" icon={Compass}>
            Explore More Cars
          </Button>
        </Link>
      </div>

      {savedCars.length === 0 ? (
        <div className="py-20 text-center rounded-3xl bg-dark-900/40 border border-white/10 p-8">
          <div className="w-16 h-16 rounded-2xl bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto mb-4 text-rose-400">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">No Saved Vehicles Yet</h3>
          <p className="text-xs text-slate-400 mb-6 max-w-sm mx-auto">
            Click the heart icon on any vehicle card in the explore catalog to bookmark it here for quick booking.
          </p>
          <Link to="/explore">
            <Button variant="outline" size="sm">
              Discover Cars
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {savedCars.map((car) => (
            <CarCard key={car.id} car={car} enable3DTilt={true} />
          ))}
        </div>
      )}
    </div>
  );
}

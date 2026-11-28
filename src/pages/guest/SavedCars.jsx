import React from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import CarCard from '../../components/car/CarCard';
import Button from '../../components/common/Button';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import { Heart } from 'lucide-react';

export default function SavedCars() {
  const { savedCars } = useCars();

  return (
    <div className="space-y-10 max-w-6xl mx-auto">
      <SectionHeading
        kicker="Wishlist"
        title="Saved"
        titleAccent="Vehicles."
        description={`${savedCars.length} ${savedCars.length === 1 ? 'car' : 'cars'} saved for your upcoming journeys`}
        linkLabel="Explore More Cars"
        linkTo="/explore"
      />

      {savedCars.length === 0 ? (
        <div className="py-20 text-center rounded-3xl glass-panel p-8">
          <div className="w-16 h-16 rounded-full bg-rose-500/10 border border-rose-500/30 flex items-center justify-center mx-auto mb-4 text-rose-400">
            <Heart className="w-8 h-8" />
          </div>
          <h3 className="display text-2xl text-white mb-2">No Saved Vehicles Yet</h3>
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
          {savedCars.map((car, i) => (
            <Reveal key={car.id} delay={(i % 3) * 0.06}>
              <CarCard car={car} enable3DTilt={true} />
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
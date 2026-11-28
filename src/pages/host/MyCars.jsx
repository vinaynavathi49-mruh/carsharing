import React from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import { Car, PlusCircle, Edit3, Trash2, MapPin, ArrowRight } from 'lucide-react';

export default function MyCars() {
  const { cars, deleteCar } = useCars();
  const { currentUser } = useAuth();

  const hostCars = cars.filter(c => c.host?.id === currentUser?.id || currentUser?.role === 'host');

  return (
    <div className="space-y-12 max-w-6xl mx-auto pb-16">
      <SectionHeading
        kicker="Fleet Manager"
        title="My Listed Vehicles"
        titleAccent="."
        description={`Manage pricing, availability, and specifications for your ${hostCars.length} fleet vehicles.`}
      />

      <Reveal delay={0.1}>
        <Link to="/host/add-car">
          <Button variant="primary" size="md" icon={PlusCircle} className="shadow-glow-cyan">
            List New Vehicle
          </Button>
        </Link>
      </Reveal>

      {hostCars.length === 0 ? (
        <Reveal>
          <div className="py-20 text-center rounded-3xl glass-panel p-8">
            <div className="w-16 h-16 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center mx-auto mb-5">
              <Car className="w-8 h-8 text-cyan-400" />
            </div>
            <h3 className="display text-2xl text-white mb-2">No Vehicles in Fleet</h3>
            <p className="text-xs text-slate-400 mb-6">Start earning by listing your first car on DriveShare today.</p>
            <Link to="/host/add-car">
              <Button variant="primary" size="sm" icon={PlusCircle}>
                List Your Car
              </Button>
            </Link>
          </div>
        </Reveal>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {hostCars.map((car, i) => (
            <Reveal key={car.id} delay={i * 0.06}>
              <div className="group overflow-hidden rounded-2xl glass-card glass-card-hover flex flex-col justify-between h-full">
                <div className="relative aspect-[16/10] overflow-hidden bg-dark-950 car-zoom">
                  <img
                    src={car.images?.[0]}
                    alt={car.model}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-dark-950/85 via-dark-950/10 to-transparent pointer-events-none" />
                  <div className="absolute top-3 left-3">
                    <Badge variant="emerald" size="sm" dot>
                      ACTIVE LISTING
                    </Badge>
                  </div>
                </div>

                <div className="p-5 space-y-4 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="kicker text-cyan-400 block">{car.brand}</span>
                    <h3 className="display text-lg text-white mt-1">{car.model} ({car.year})</h3>
                    <p className="text-xs text-slate-400 flex items-center gap-1.5 mt-1.5">
                      <MapPin className="w-3 h-3 text-cyan-400" />
                      {car.location}
                    </p>
                  </div>

                  <div className="grid grid-cols-2 gap-2 bg-dark-950/60 p-3 rounded-xl border border-white/[0.07]">
                    <div>
                      <span className="kicker text-slate-500 block mb-1">Daily Rate</span>
                      <strong className="display text-white">₹{car.pricePerDay.toLocaleString('en-IN')}</strong>
                    </div>
                    <div>
                      <span className="kicker text-slate-500 block mb-1">Completed Trips</span>
                      <strong className="display text-cyan-400">{car.tripCount || 0} Trips</strong>
                    </div>
                  </div>

                  <div className="pt-3 mt-1 border-t border-white/[0.07] flex items-center justify-between gap-2">
                    <Link
                      to={`/car/${car.id}`}
                      className="group/link inline-flex items-center gap-1 text-[11px] text-slate-300 hover:text-white font-bold uppercase tracking-[0.14em] transition-colors"
                    >
                      Preview Public
                      <ArrowRight className="w-3 h-3 text-cyan-400 transition-transform duration-300 group-hover/link:translate-x-0.5" />
                    </Link>

                    <div className="flex items-center gap-2">
                      <Link to={`/host/edit-car/${car.id}`}>
                        <Button variant="secondary" size="sm" icon={Edit3}>
                          Edit
                        </Button>
                      </Link>

                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10 p-2"
                        onClick={() => deleteCar(car.id)}
                        title="Delete Listing"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
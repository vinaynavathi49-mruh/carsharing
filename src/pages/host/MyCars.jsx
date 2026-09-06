import React from 'react';
import { Link } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import { useAuth } from '../../context/AuthContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Car, PlusCircle, Edit3, Trash2, MapPin, Gauge, Fuel } from 'lucide-react';

export default function MyCars() {
  const { cars, deleteCar } = useCars();
  const { currentUser } = useAuth();

  const hostCars = cars.filter(c => c.host?.id === currentUser?.id || currentUser?.role === 'host');

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="superhost" size="sm" className="mb-1.5">FLEET MANAGER</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            My Listed Vehicles
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Manage pricing, availability, and specifications for your {hostCars.length} fleet vehicles.
          </p>
        </div>

        <Link to="/host/add-car">
          <Button variant="primary" size="md" icon={PlusCircle} className="shadow-glow-cyan">
            List New Vehicle
          </Button>
        </Link>
      </div>

      {hostCars.length === 0 ? (
        <div className="py-20 text-center rounded-3xl bg-dark-900/40 border border-white/10 p-8">
          <Car className="w-16 h-16 text-slate-500 mx-auto mb-4" />
          <h3 className="text-lg font-bold text-white mb-2">No Vehicles in Fleet</h3>
          <p className="text-xs text-slate-400 mb-6">Start earning by listing your first car on DriveShare today.</p>
          <Link to="/host/add-car">
            <Button variant="primary" size="sm" icon={PlusCircle}>
              List Your Car
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {hostCars.map((car) => (
            <div
              key={car.id}
              className="p-5 rounded-3xl bg-dark-900 border border-white/10 hover:border-cyan-500/30 transition-all flex flex-col justify-between"
            >
              <div className="space-y-3">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-dark-950">
                  <img
                    src={car.images?.[0]}
                    alt={car.model}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-3 left-3">
                    <Badge variant="emerald" size="sm" dot>
                      ACTIVE LISTING
                    </Badge>
                  </div>
                </div>

                <div>
                  <span className="text-[10px] font-bold text-cyan-400 uppercase">{car.brand}</span>
                  <h3 className="text-base font-extrabold text-white">{car.model} ({car.year})</h3>
                  <p className="text-xs text-slate-400 flex items-center gap-1 mt-0.5">
                    <MapPin className="w-3 h-3 text-cyan-400" />
                    {car.location}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-2 text-xs bg-dark-950 p-2.5 rounded-xl border border-white/5">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">Daily Rate</span>
                    <strong className="text-white">₹{car.pricePerDay.toLocaleString('en-IN')}</strong>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block">Completed Trips</span>
                    <strong className="text-cyan-400">{car.tripCount || 0} Trips</strong>
                  </div>
                </div>
              </div>

              <div className="pt-4 mt-4 border-t border-white/10 flex items-center justify-between gap-2">
                <Link to={`/car/${car.id}`} className="text-xs text-slate-300 hover:text-white font-semibold">
                  Preview Public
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
          ))}
        </div>
      )}
    </div>
  );
}

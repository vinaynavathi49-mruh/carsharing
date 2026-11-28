import React, { useState } from 'react';
import { useCars } from '../../context/CarContext';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import { Car, Search, Trash2, Eye, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function ManageCars() {
  const { cars, deleteCar } = useCars();
  const [search, setSearch] = useState('');

  const filtered = cars.filter(c => {
    if (search) {
      const q = search.toLowerCase();
      return c.brand.toLowerCase().includes(q) || c.model.toLowerCase().includes(q) || c.location.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-8 sm:space-y-10 max-w-6xl mx-auto">
      {/* Page Header */}
      <SectionHeading
        kicker="Fleet Compliance"
        title="Manage Platform Vehicles"
        description={`${cars.length} active vehicles registered in the national fleet catalog.`}
      />

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Filter by brand, model, city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-dark-900/70 border border-white/[0.07] rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/40 focus:bg-dark-900 transition-colors"
        />
      </div>

      {/* Fleet Table */}
      <Reveal y={18} duration={0.8}>
        <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="display text-lg text-white tracking-tight flex items-center gap-2.5">
              <Car className="w-5 h-5 text-cyan-400" />
              National Fleet Catalog
            </h3>
            <Badge variant="cyan" size="sm" dot>{filtered.length} VEHICLES</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  <th className="pb-3 pr-4 whitespace-nowrap">Vehicle</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Category</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Hub City</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Daily Rate</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Host</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Rating</th>
                  <th className="pb-3 text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {filtered.map((car) => (
                  <tr key={car.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={car.images?.[0]}
                          alt={car.model}
                          className="w-12 h-9 rounded-xl object-cover border border-white/10"
                        />
                        <div>
                          <span className="font-bold text-white block">{car.brand} {car.model}</span>
                          <span className="text-[10px] text-slate-400 font-mono">{car.year}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 pr-4">
                      <Badge variant="cyan" size="sm">{car.category}</Badge>
                    </td>
                    <td className="py-3.5 pr-4 text-slate-300">{car.location}</td>
                    <td className="py-3.5 pr-4 font-mono font-bold text-emerald-400">₹{car.pricePerDay.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 pr-4 text-slate-300">{car.host?.name || 'Verified Host'}</td>
                    <td className="py-3.5 pr-4 font-bold text-amber-400">{car.rating} ★</td>
                    <td className="py-3.5 text-right space-x-2">
                      <Link to={`/car/${car.id}`}>
                        <Button variant="ghost" size="sm" icon={Eye}>
                          View
                        </Button>
                      </Link>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                        onClick={() => deleteCar(car.id)}
                      >
                        Delete
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
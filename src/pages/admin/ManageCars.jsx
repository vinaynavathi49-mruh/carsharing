import React, { useState } from 'react';
import { useCars } from '../../context/CarContext';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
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
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="rose" size="sm" className="mb-1.5">FLEET COMPLIANCE</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Manage Platform Vehicles
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            {cars.length} active vehicles registered in the national fleet catalog.
          </p>
        </div>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Filter by brand, model, city..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-dark-900 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
        />
      </div>

      <div className="p-6 rounded-3xl bg-dark-900 border border-white/10 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-mono uppercase tracking-wider">
                <th className="pb-3">Vehicle</th>
                <th className="pb-3">Category</th>
                <th className="pb-3">Hub City</th>
                <th className="pb-3">Daily Rate</th>
                <th className="pb-3">Host</th>
                <th className="pb-3">Rating</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((car) => (
                <tr key={car.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={car.images?.[0]}
                        alt={car.model}
                        className="w-12 h-9 rounded-lg object-cover border border-white/10"
                      />
                      <div>
                        <span className="font-bold text-white block">{car.brand} {car.model}</span>
                        <span className="text-[10px] text-slate-400 font-mono">{car.year}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5">
                    <Badge variant="cyan" size="sm">{car.category}</Badge>
                  </td>
                  <td className="py-3.5 text-slate-300">{car.location}</td>
                  <td className="py-3.5 font-mono font-bold text-emerald-400">₹{car.pricePerDay.toLocaleString('en-IN')}</td>
                  <td className="py-3.5 text-slate-300">{car.host?.name || 'Verified Host'}</td>
                  <td className="py-3.5 font-bold text-amber-400">{car.rating} ★</td>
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
    </div>
  );
}

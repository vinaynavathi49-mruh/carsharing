import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { ArrowLeft, Save, Trash2 } from 'lucide-react';

export default function EditCar() {
  const { id } = useParams();
  const { getCarById, updateCar, deleteCar } = useCars();
  const navigate = useNavigate();

  const car = getCarById(id);

  const [pricePerDay, setPricePerDay] = useState(car?.pricePerDay || 25000);
  const [deposit, setDeposit] = useState(car?.deposit || 30000);
  const [description, setDescription] = useState(car?.description || '');
  const [guidelines, setGuidelines] = useState(car?.guidelines || '');

  if (!car) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-bold text-white mb-2">Vehicle Not Found</h2>
        <Link to="/host/my-cars"><Button variant="primary" size="sm">Back to Fleet</Button></Link>
      </div>
    );
  }

  const handleSave = (e) => {
    e.preventDefault();
    updateCar(car.id, {
      pricePerDay: Number(pricePerDay),
      deposit: Number(deposit),
      description,
      guidelines
    });
    navigate('/host/my-cars');
  };

  const handleDelete = () => {
    if (confirm(`Are you sure you want to delete ${car.brand} ${car.model}?`)) {
      deleteCar(car.id);
      navigate('/host/my-cars');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <Link
        to="/host/my-cars"
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to My Fleet</span>
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="superhost" size="sm" className="mb-1.5">EDIT LISTING</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display">
            Edit {car.brand} {car.model}
          </h1>
          <p className="text-xs text-slate-300">Update pricing, security deposit and host guidelines</p>
        </div>

        <Button
          variant="danger"
          size="sm"
          icon={Trash2}
          onClick={handleDelete}
        >
          Remove Listing
        </Button>
      </div>

      <div className="p-6 sm:p-8 rounded-3xl bg-dark-900 border border-white/15 shadow-2xl">
        <form onSubmit={handleSave} className="space-y-6">
          <div className="flex items-center gap-4 pb-6 border-b border-white/10">
            <img
              src={car.images?.[0]}
              alt={car.model}
              className="w-24 h-16 rounded-xl object-cover border border-white/10"
            />
            <div>
              <span className="text-xs font-bold text-cyan-400 uppercase">{car.brand}</span>
              <h3 className="text-lg font-bold text-white">{car.model} ({car.year})</h3>
              <p className="text-xs text-slate-400">{car.location} • {car.category}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                Daily Rental Rate (₹ INR)
              </label>
              <input
                type="number"
                required
                value={pricePerDay}
                onChange={(e) => setPricePerDay(e.target.value)}
                className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono font-bold focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                Refundable Deposit (₹ INR)
              </label>
              <input
                type="number"
                required
                value={deposit}
                onChange={(e) => setDeposit(e.target.value)}
                className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono font-bold focus:outline-none focus:border-cyan-400"
              />
            </div>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
              Vehicle Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
              Host Guidelines & Rules
            </label>
            <textarea
              rows={3}
              value={guidelines}
              onChange={(e) => setGuidelines(e.target.value)}
              className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
            />
          </div>

          <div className="pt-4 flex gap-3">
            <Button
              type="submit"
              variant="primary"
              size="lg"
              icon={Save}
              className="shadow-glow-cyan font-bold flex-1"
            >
              Save Changes
            </Button>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              onClick={() => navigate('/host/my-cars')}
            >
              Cancel
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}

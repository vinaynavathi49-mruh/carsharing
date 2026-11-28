import React, { useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useCars } from '../../context/CarContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SectionHeading from '../../components/common/SectionHeading';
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
        <h2 className="display text-2xl text-white mb-3">Vehicle Not Found</h2>
        <p className="text-xs text-slate-400 mb-6">This listing may have been removed from your fleet.</p>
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
    <div className="max-w-4xl mx-auto space-y-10 pb-16">
      <Link
        to="/host/my-cars"
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to My Fleet</span>
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <SectionHeading
          kicker="Edit Listing"
          title={`Edit ${car.brand} ${car.model}`}
          description="Update pricing, security deposit and host guidelines"
          className="flex-1"
        />
        <Badge variant="superhost" size="sm" className="shrink-0 sm:hidden">EDIT LISTING</Badge>
        <Button
          variant="danger"
          size="sm"
          icon={Trash2}
          onClick={handleDelete}
          className="shrink-0"
        >
          Remove Listing
        </Button>
      </div>

      <div className="rounded-3xl glass-card p-6 sm:p-10 shadow-card">
        <form onSubmit={handleSave} className="space-y-7">
          <div className="flex items-center gap-4 pb-6 border-b border-white/[0.07]">
            <div className="w-24 h-16 rounded-xl overflow-hidden border border-white/10 bg-dark-950 car-zoom shrink-0">
              <img
                src={car.images?.[0]}
                alt={car.model}
                className="w-full h-full object-cover"
              />
            </div>
            <div>
              <span className="kicker text-cyan-400 block mb-1">{car.brand} · {car.category}</span>
              <h3 className="display text-lg text-white">{car.model} ({car.year})</h3>
              <p className="text-xs text-slate-400 mt-0.5">{car.location}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="kicker text-slate-400 block mb-1.5">
                Daily Rental Rate (₹ INR)
              </label>
              <input
                type="number"
                required
                value={pricePerDay}
                onChange={(e) => setPricePerDay(e.target.value)}
                className="w-full bg-dark-950/60 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white font-mono font-bold focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>

            <div>
              <label className="kicker text-slate-400 block mb-1.5">
                Refundable Deposit (₹ INR)
              </label>
              <input
                type="number"
                required
                value={deposit}
                onChange={(e) => setDeposit(e.target.value)}
                className="w-full bg-dark-950/60 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white font-mono font-bold focus:outline-none focus:border-cyan-500/50 transition-colors"
              />
            </div>
          </div>

          <div>
            <label className="kicker text-slate-400 block mb-1.5">
              Vehicle Description
            </label>
            <textarea
              rows={4}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full bg-dark-950/60 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
          </div>

          <div>
            <label className="kicker text-slate-400 block mb-1.5">
              Host Guidelines & Rules
            </label>
            <textarea
              rows={3}
              value={guidelines}
              onChange={(e) => setGuidelines(e.target.value)}
              className="w-full bg-dark-950/60 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
            />
          </div>

          <div className="pt-4 flex flex-col sm:flex-row gap-3">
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
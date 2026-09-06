import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import {
  TrendingUp,
  ShieldCheck,
  CalendarCheck,
  KeyRound,
  CheckCircle2,
  DollarSign,
  Users,
  Award,
  ArrowRight,
  Sparkles,
  Zap
} from 'lucide-react';

export default function BecomeHost() {
  const { userRole, switchRole } = useAuth();
  const navigate = useNavigate();

  const [carType, setCarType] = useState('Luxury'); // Luxury, Supercar, SUV, Electric, Standard
  const [daysPerMonth, setDaysPerMonth] = useState(14);

  const ratesByType = {
    Supercar: 26000,
    Luxury: 18000,
    SUV: 12000,
    Electric: 15000,
    Standard: 6500
  };

  const currentRate = ratesByType[carType] || 15000;
  const annualHostEarnings = Math.round(daysPerMonth * currentRate * 12 * 0.85);

  const handleStartListing = () => {
    switchRole('host');
    navigate('/host/add-car');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
      {/* Hero */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
        <div className="lg:col-span-7 space-y-6">
          <Badge variant="emerald" size="sm">HOST WITH CONFIDENCE</Badge>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black text-white tracking-tight font-display leading-[1.1]">
            Turn your car into an <span className="gradient-text-cyan">asset that pays you</span>.
          </h1>
          <p className="text-base sm:text-lg text-slate-300 leading-relaxed max-w-xl">
            Offset car loans, insurance, and maintenance costs by sharing your vehicle with vetted, trustworthy drivers when you aren't using it.
          </p>

          <div className="flex flex-wrap items-center gap-3.5 pt-2">
            <Button
              variant="primary"
              size="lg"
              icon={KeyRound}
              onClick={handleStartListing}
              className="shadow-glow-cyan"
            >
              List Your Car Now
            </Button>
            <Link to="/how-it-works">
              <Button variant="secondary" size="lg">
                Learn About Protection
              </Button>
            </Link>
          </div>
        </div>

        {/* Dynamic Earnings Interactive Widget */}
        <div className="lg:col-span-5 p-6 sm:p-8 rounded-3xl bg-dark-900 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
          <div className="flex items-center justify-between pb-4 border-b border-white/10">
            <span className="text-xs font-bold text-white uppercase tracking-wider">
              Earnings Calculator
            </span>
            <Badge variant="emerald" size="sm">85% Payout</Badge>
          </div>

          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
              Select Your Car Category
            </label>
            <div className="grid grid-cols-3 gap-2">
              {['Luxury', 'Supercar', 'SUV', 'Electric', 'Standard'].map((type) => (
                <button
                  key={type}
                  onClick={() => setCarType(type)}
                  className={`py-2 px-2.5 rounded-xl text-xs font-bold transition-all ${
                    carType === type
                      ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                      : 'bg-dark-950 border border-white/10 text-slate-400 hover:text-white'
                  }`}
                >
                  {type}
                </button>
              ))}
            </div>
          </div>

          <div>
            <div className="flex justify-between text-xs font-bold text-slate-300 mb-1.5">
              <span>Days shared per month:</span>
              <span className="text-cyan-400 font-mono">{daysPerMonth} Days</span>
            </div>
            <input
              type="range"
              min="3"
              max="26"
              value={daysPerMonth}
              onChange={(e) => setDaysPerMonth(Number(e.target.value))}
              className="w-full accent-cyan-400 cursor-pointer"
            />
          </div>

          <div className="p-4 rounded-2xl bg-dark-950 border border-cyan-500/30 text-center">
            <span className="text-[10px] font-mono uppercase text-slate-400 tracking-widest block">
              Estimated Net Annual Take-Home
            </span>
            <div className="text-3xl sm:text-4xl font-black text-white font-display my-2">
              ₹{annualHostEarnings.toLocaleString('en-IN')}
            </div>
            <span className="text-[11px] text-emerald-400 font-medium block">
              ~₹{Math.round(annualHostEarnings / 12).toLocaleString('en-IN')} / month average
            </span>
          </div>

          <Button
            variant="primary"
            size="md"
            className="w-full font-bold"
            onClick={handleStartListing}
          >
            Start Listing Wizard &rarr;
          </Button>
        </div>
      </div>

      {/* Host Protection Pillars */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        <div className="p-6 rounded-2xl bg-dark-900/70 border border-white/10 backdrop-blur-xl">
          <div className="w-12 h-12 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mb-4">
            <ShieldCheck className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">₹50 Lakh Vehicle Insurance</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Every booking is fully covered by our comprehensive insurance policy. Your personal car insurance is never impacted in case of any incident.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-dark-900/70 border border-white/10 backdrop-blur-xl">
          <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mb-4">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Rigorous Guest Screening</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Guests are verified with biometric Govt ID check and driving history before booking. You always have the final say on who drives your car.
          </p>
        </div>

        <div className="p-6 rounded-2xl bg-dark-900/70 border border-white/10 backdrop-blur-xl">
          <div className="w-12 h-12 rounded-xl bg-indigo-500/10 border border-indigo-500/30 text-indigo-400 flex items-center justify-center mb-4">
            <TrendingUp className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-bold text-white mb-2">Weekly Direct Payouts</h3>
          <p className="text-xs text-slate-300 leading-relaxed">
            Earnings are deposited straight into your bank account every single week with zero hidden deductions.
          </p>
        </div>
      </div>
    </div>
  );
}

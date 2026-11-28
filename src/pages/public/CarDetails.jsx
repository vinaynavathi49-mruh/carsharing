import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { isSupabaseConfigured } from '../../lib/supabase';
import * as reviewService from '../../services/reviewService';
import { useCars } from '../../context/CarContext';
import { useAuth } from '../../context/AuthContext';
import ImageGallery from '../../components/car/ImageGallery';
import BookingModal from '../../components/booking/BookingModal';
import Rating from '../../components/common/Rating';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import CarGrid from '../../components/car/CarGrid';
import Reveal from '../../components/motion/Reveal';
import { MOCK_REVIEWS } from '../../data/mockReviews';
import {
  ShieldCheck,
  Zap,
  Heart,
  Share2,
  MapPin,
  CheckCircle2,
  Sparkles,
  Lock,
  KeyRound,
  BadgeCheck,
  Star,
  TrendingUp,
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

function computeDna(car) {
  const hp = Number((car.horsepower || '0').replace(/\D/g, '')) || 400;
  const accel = Number((car.acceleration || '3.5').match(/[\d.]+/)?.[0] || 3.5);
  const price = Number(car.pricePerDay || 10000);
  const seats = Number(car.seats || 4);
  const isEv = (car.fuel || '').toLowerCase().includes('electric');
  const category = car.category || '';
  const offRoad = category === 'Off-Road';
  const suv = category === 'SUV';

  const performance = Math.round(Math.max(20, Math.min(98, (hp / 600) * 55 + ((5.4 - accel) / 3.4) * 45)));
  const luxury = Math.round(Math.max(18, Math.min(98, (price / 32000) * 55 + (category === 'Luxury' ? 22 : category === 'Supercar' ? 16 : 8) + (seats >= 5 ? 4 : 0))));
  const comfort = Math.round(Math.max(30, Math.min(95, 46 + (car.features?.length || 6) * 3 + (seats >= 5 ? 12 : 0))));
  const efficiency = isEv
    ? Math.round(Math.max(60, Math.min(98, 82)))
    : Math.round(Math.max(15, Math.min(70, 30 - (price / 45000) * 20)));
  const adventure = offRoad
    ? 96
    : suv
      ? 82
      : category === 'Supercar'
        ? 74
        : Math.round(38 + (performance - 45) * 0.45);

  return { PERFORMANCE: performance, COMFORT: comfort, LUXURY: luxury, EFFICIENCY: efficiency, ADVENTURE: adventure };
}

const BEST_FOR = {
  Supercar: ['Dynamic Weekends', 'Occasions', 'Photo Shoots', 'Airport Run'],
  Electric: ['City Commutes', 'Eco Conscious Trips', 'Silent Cruises', 'Business'],
  Luxury: ['Corporate Travel', 'Airport Transfers', 'Weddings', 'Date Nights'],
  SUV: ['Family Road Trips', 'Hill Station Getaways', 'Airport Runs', 'Group Outings'],
  'Off-Road': ['Hill Stations', 'Canyon Runs', 'Adventure Camps', 'Monsoon Drives'],
  Performance: ['Track Days', 'Mountain Roads', 'Late Night Drives', 'Weekends'],
};

function DnaBar({ label, value }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-1.5">
        <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400">{label}</span>
        <span className="kicker text-cyan-300">{value}</span>
      </div>
      <div className="h-[3px] bg-white/[0.07] rounded-full overflow-hidden">
        <Reveal y={8} duration={1}>
          <div
            className="h-full bg-gradient-to-r from-cyan-600 to-cyan-400 rounded-full"
            style={{ width: `${value}%` }}
          />
        </Reveal>
      </div>
    </div>
  );
}

export default function CarDetails() {
  const { id } = useParams();
  const { getCarById, cars, isFavorite, toggleFavorite } = useCars();
  const { isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [activeMediaTab, setActiveMediaTab] = useState('photos');
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  const [bookingDays, setBookingDays] = useState(3);
  const [startDate, setStartDate] = useState('2026-09-02');
  const [endDate, setEndDate] = useState('2026-09-05');

  const car = getCarById(id) || cars[0];
  const favorite = isFavorite(car.id);
  const similarCars = cars.filter(c => c.id !== car.id && (c.category === car.category || c.location === car.location)).slice(0, 3);
  const [carReviews, setCarReviews] = useState(
    MOCK_REVIEWS.filter(r => r.carId === car.id || r.carId === 'car-1')
  );

  const dna = computeDna(car);
  const bestFor = BEST_FOR[car.category] || BEST_FOR.Performance;

  useEffect(() => {
    if (!isSupabaseConfigured || !car?.id) return;
    let active = true;
    reviewService
      .getCarReviews(car.id)
      .then((reviews) => { if (active) setCarReviews(reviews); })
      .catch((err) => console.error('Failed to load reviews', err));
    return () => { active = false; };
  }, [car?.id, isSupabaseConfigured]);

  const baseRate = car.pricePerDay * bookingDays;
  const serviceFee = Math.round(baseRate * 0.05);
  const taxGst = Math.round((baseRate + serviceFee) * 0.18);
  const totalEstimate = baseRate + serviceFee + taxGst;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    addToast({ title: 'Link Copied', message: 'Vehicle URL copied to your clipboard!', type: 'info' });
  };

  const handleOpenBooking = () => {
    if (!isAuthenticated) {
      navigate('/login');
      return;
    }
    setBookingModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-10 sm:pt-14 pb-24 bg-noise">
      {/* ── Breadcrumb + actions ─────────────────────────────── */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-16 sm:mt-20">
        <nav className="flex items-center gap-2 text-[11px] text-slate-500 font-mono uppercase tracking-wider">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link to="/explore" className="hover:text-white transition-colors">Fleet</Link>
          <span>/</span>
          <span className="text-cyan-400">{car.brand} {car.model}</span>
        </nav>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2.5 rounded-full bg-dark-900 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors flex items-center gap-1.5 text-[11px] font-semibold"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Share</span>
          </button>
          <button
            onClick={() => toggleFavorite(car.id)}
            className={`p-2.5 rounded-full border transition-all text-[11px] font-semibold flex items-center gap-1.5 ${
              favorite
                ? 'bg-rose-500/20 border-rose-500/50 text-rose-400'
                : 'bg-dark-900 border-white/10 text-slate-300 hover:text-white'
            }`}
          >
            <Heart className={`w-4 h-4 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`} />
            <span className="hidden sm:inline">{favorite ? 'Saved' : 'Save'}</span>
          </button>
        </div>
      </div>

      {/* ── Editorial title ──────────────────────────────────── */}
      <div className="mt-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div>
          <div className="flex items-center gap-2 mb-3">
            {[`${car.brand} · ${car.year}`, car.category].filter(Boolean).map(tag => (
              <Badge key={tag} variant="cyan" size="sm">{tag}</Badge>
            ))}
            {car.isSuperhost && <Badge variant="superhost" size="sm">Superhost</Badge>}
            {car.instantBook && <Badge variant="emerald" size="sm">Instant Book</Badge>}
          </div>
          <h1 className="display text-4xl sm:text-5xl lg:text-7xl text-white tracking-tight leading-[0.98]">
            {car.brand} <span className="gradient-text-accent">{car.model}</span>
          </h1>
          <p className="text-sm text-slate-400 mt-3 font-medium flex items-center gap-2">
            <MapPin className="w-4 h-4 text-cyan-400" />
            {car.address || car.location}
          </p>
        </div>

        <div className="flex items-center gap-4 bg-dark-900/70 border border-white/[0.07] p-4 rounded-2xl self-start lg:self-end">
          <Rating rating={car.rating} reviewsCount={car.reviewCount} size="lg" />
          <div className="h-6 w-px bg-white/10" />
          <div>
            <span className="display text-xl text-white">{car.tripCount}</span>
            <span className="kicker text-slate-500 block">Trips done</span>
          </div>
        </div>
      </div>

      {/* ── Media ────────────────────────────────────────────── */}
      <div className="mt-10">
        <div className="flex items-center gap-6 border-b border-white/[0.07] pb-3 mb-6">
          <button
            onClick={() => setActiveMediaTab('photos')}
            className={`text-[11px] font-bold uppercase tracking-[0.16em] pb-3 -mb-px border-b-2 transition-all ${
              activeMediaTab === 'photos'
                ? 'text-white border-cyan-400'
                : 'text-slate-500 border-transparent hover:text-white'
            }`}
          >
            HD Gallery ({car.images?.length || 3})
          </button>
          <button
            onClick={() => setActiveMediaTab('allphotos')}
            className={`flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] pb-3 -mb-px border-b-2 transition-all ${
              activeMediaTab === 'allphotos'
                ? 'text-white border-cyan-400'
                : 'text-slate-500 border-transparent hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" /> All Photos
          </button>
        </div>

        {activeMediaTab === 'photos' ? (
          <Reveal y={20}><ImageGallery images={car.images} carName={`${car.brand} ${car.model}`} /></Reveal>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {(car.images || []).map((img, idx) => (
              <div key={idx} className="relative aspect-[4/3] overflow-hidden rounded-xl border border-white/10 group cursor-pointer">
                <img
                  src={img}
                  alt={`${car.brand} ${car.model} photo ${idx + 1}`}
                  className="w-full h-full object-cover object-center img-hover"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ── Main: storytelling chapters + sticky booking ─────── */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-16 items-start">
        {/* Left content */}
        <div className="lg:col-span-8 space-y-16">
          {/* 01 PERFORMANCE */}
          <section className="scroll-mt-28">
            <ChapterHeader index="01" kicker="Performance" title="Technical DNA" />
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { label: 'Horsepower', value: car.horsepower || '443 HP' },
                { label: '0–100 km/h', value: car.acceleration || '3.5s' },
                { label: 'Top Speed', value: car.topSpeed || '308 km/h' },
                { label: 'Range', value: car.mileage || '9.2 km/l' },
              ].map(stat => (
                <div key={stat.label} className="p-4 rounded-xl bg-dark-900/50 border border-white/[0.06]">
                  <span className="kicker text-slate-500 block mb-2">{stat.label}</span>
                  <span className="display text-lg text-white">{stat.value}</span>
                </div>
              ))}
            </div>
            <div className="grid grid-cols-3 gap-3 mt-3 text-[11px] text-slate-400">
              {[
                ['Transmission', car.transmission],
                ['Fuel', car.fuel],
                ['Seating', `${car.seats} seats`],
              ].map(([k, v]) => (
                <div key={k} className="px-4 py-3 rounded-xl bg-dark-950/40 border border-white/[0.05]">
                  <span className="block text-slate-500 uppercase tracking-wider text-[9px] mb-1">{k}</span>
                  <strong className="text-white font-semibold">{v}</strong>
                </div>
              ))}
            </div>
          </section>

          {/* 02 CAR DNA */}
          <section className="scroll-mt-28">
            <ChapterHeader index="02" kicker="Car DnA" title="How this car feels." />
            <div className="p-7 rounded-2xl glass-panel space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6">
                <DnaBar label="Performance" value={dna.PERFORMANCE} />
                <DnaBar label="Comfort" value={dna.COMFORT} />
                <DnaBar label="Luxury" value={dna.LUXURY} />
                <DnaBar label="Efficiency" value={dna.EFFICIENCY} />
              </div>
              <DnaBar label="Adventure" value={dna.ADVENTURE} />

              <div className="pt-5 border-t border-white/[0.07]">
                <span className="kicker text-slate-500 block mb-3">Best For</span>
                <div className="flex flex-wrap gap-2">
                  {bestFor.map(b => (
                    <span key={b} className="text-[11px] font-semibold px-3 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-200">
                      {b}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </section>

          {/* 03 EQUIPMENT */}
          <section className="scroll-mt-28">
            <ChapterHeader index="03" kicker="Equipment" title="Included & loaded." />
            <p className="text-sm text-slate-400 leading-relaxed mb-6">{car.description}</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {car.features?.map((feat) => (
                <div key={feat} className="flex items-center gap-2.5 p-3 rounded-xl bg-dark-900/40 border border-white/[0.05] text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </section>

          {/* 04 OWNER */}
          <section className="scroll-mt-28">
            <ChapterHeader index="04" kicker="Owner" title="Meet your host." />
            <div className="p-7 rounded-2xl glass-panel flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <img
                  src={car.host?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"}
                  alt={car.host?.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-cyan-500/40"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="display text-lg text-white">{car.host?.name}</h4>
                    {car.host?.isSuperhost && <Badge variant="superhost" size="sm">Superhost</Badge>}
                  </div>
                  <p className="text-xs text-slate-400 mt-1">
                    {car.host?.joinDate} • {car.host?.totalTrips} trips hosted
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-5 text-xs">
                <div>
                  <span className="kicker text-slate-500 block mb-1">Response</span>
                  <span className="text-emerald-400 font-bold flex items-center gap-1">
                    <Zap className="w-3 h-3" /> {car.host?.responseRate || '99%'}
                  </span>
                </div>
                <div>
                  <span className="kicker text-slate-500 block mb-1">Time</span>
                  <span className="text-white font-bold">{car.host?.responseTime || '< 10 mins'}</span>
                </div>
              </div>

              <div className="w-full sm:w-auto grid grid-cols-3 sm:flex sm:items-center gap-2 sm:gap-3">
                {['Identity', 'Vehicle', 'Trust'].map(v => (
                  <span key={v} className="flex items-center gap-1 text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                    <BadgeCheck className="w-3.5 h-3.5" /> {v}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* 05 PROTECTION */}
          <section className="scroll-mt-28">
            <ChapterHeader index="05" kicker="Protection" title="Ride with cover." />
            <div className="p-7 rounded-2xl glass-panel space-y-3">
              <h4 className="text-sm font-bold text-white flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                Rental Guidelines & Protection Policy
              </h4>
              <p className="text-xs text-slate-400 leading-relaxed">
                {car.guidelines || "Valid Indian Driving License and government-issued ID required. Vehicle must be returned in similar cleanliness and fuel state."}
              </p>
              <div className="flex flex-wrap gap-2 pt-2">
                <span className="kicker text-emerald-400">₹50L insurance incl.</span>
                <span className="kicker text-slate-500">• Free cancellation 24h</span>
                <span className="kicker text-slate-500">• 24/7 roadside</span>
              </div>
            </div>
          </section>

          {/* Reviews */}
          <section className="scroll-mt-28 pt-4 border-t border-white/[0.07]">
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="kicker text-cyan-400 block mb-2">Verified Guests</span>
                <h3 className="display text-2xl text-white">Reviews ({carReviews.length})</h3>
              </div>
              <Rating rating={car.rating} reviewsCount={car.reviewCount} size="lg" />
            </div>

            <div className="space-y-3">
              {carReviews.map(rev => (
                <div key={rev.id} className="p-5 rounded-xl bg-dark-900/40 border border-white/[0.06] space-y-3">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <img src={rev.authorAvatar} alt={rev.authorName} className="w-8 h-8 rounded-full object-cover" />
                      <div>
                        <span className="text-xs font-bold text-white block">{rev.authorName}</span>
                        <span className="text-[10px] text-slate-500 font-mono uppercase tracking-wider">
                          {rev.date} • {rev.tripType}
                        </span>
                      </div>
                    </div>
                    <Rating rating={rev.rating} showCount={false} size="sm" />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          </section>
        </div>

        {/* Right sticky booking */}
        <div className="lg:col-span-4 lg:sticky lg:top-28">
          <div className="rounded-2xl glass-panel p-7 space-y-6">
            <div className="flex items-baseline justify-between pb-5 border-b border-white/[0.07]">
              <div>
                <span className="display text-4xl text-white tracking-tight">
                  ₹{car.pricePerDay.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-slate-400 ml-1">/ day</span>
              </div>
              <Badge variant="cyan" size="sm">Best Rate</Badge>
            </div>

            <div className="space-y-3">
              <label className="kicker text-slate-400 block">Trip Dates</label>
              <div className="grid grid-cols-2 gap-3">
                <div className="p-3 rounded-xl bg-dark-950/60 border border-white/[0.08] focus-within:border-cyan-500/40 transition-colors">
                  <span className="kicker text-slate-500 block mb-1">Start</span>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
                  />
                </div>
                <div className="p-3 rounded-xl bg-dark-950/60 border border-white/[0.08] focus-within:border-cyan-500/40 transition-colors">
                  <span className="kicker text-slate-500 block mb-1">End</span>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
                  />
                </div>
              </div>
            </div>

            <div className="space-y-2.5 text-xs text-slate-400 pt-1">
              <div className="flex justify-between">
                <span>₹{car.pricePerDay.toLocaleString('en-IN')} × {bookingDays} days</span>
                <span className="font-mono font-semibold text-white">₹{baseRate.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Platform fee (5%)</span>
                <span className="font-mono font-semibold text-white">₹{serviceFee.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>GST (18%)</span>
                <span className="font-mono font-semibold text-white">₹{taxGst.toLocaleString('en-IN')}</span>
              </div>

              <div className="pt-3 mt-2 border-t border-white/[0.07] flex justify-between items-baseline">
                <span className="text-sm font-bold text-white">Estimated Total</span>
                <span className="display text-2xl text-cyan-400">
                  ₹{totalEstimate.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            <Button
              variant="primary"
              size="lg"
              className="w-full"
              icon={KeyRound}
              onClick={handleOpenBooking}
            >
              Reserve This Drive
            </Button>

            <p className="text-[11px] text-slate-500 text-center flex items-center justify-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-400" /> Free cancellation up to 24 hours prior
            </p>
          </div>

          {/* trust strip */}
          <div className="mt-4 rounded-2xl border border-white/[0.07] bg-dark-950/40 p-5 flex items-center justify-around text-center">
            <div>
              <Star className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
              <span className="kicker text-slate-400">4.9+ rated fleet</span>
            </div>
            <div>
              <TrendingUp className="w-4 h-4 text-cyan-400 mx-auto mb-1" />
              <span className="kicker text-slate-400">Verified hosts</span>
            </div>
            <div>
              <ShieldCheck className="w-4 h-4 text-emerald-400 mx-auto mb-1" />
              <span className="kicker text-slate-400">₹50L cover</span>
            </div>
          </div>
        </div>
      </div>

      {/* Similar cars */}
      {similarCars.length > 0 && (
        <div className="mt-20 pt-14 border-t border-white/[0.07]">
          <CarGrid
            cars={similarCars}
            title="Similar in the fleet"
            subtitle="Other top vehicles you might love."
            enable3DTilt={false}
          />
        </div>
      )}

      {/* Booking modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        car={car}
      />
    </div>
  );
}

function ChapterHeader({ index, kicker, title }) {
  return (
    <div className="flex items-center gap-4 mb-6">
      <span className="display text-3xl font-black text-white/[0.08] tracking-tight">{index}</span>
      <div>
        <span className="kicker text-cyan-400 block mb-1">{kicker}</span>
        <h3 className="display text-2xl text-white tracking-tight">{title}</h3>
      </div>
    </div>
  );
}
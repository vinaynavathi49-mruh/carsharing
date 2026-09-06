import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { isSupabaseConfigured } from '../../lib/supabase';
import * as reviewService from '../../services/reviewService';
import { useCars } from '../../context/CarContext';
import { useAuth } from '../../context/AuthContext';
import ImageGallery from '../../components/car/ImageGallery';
// InteractiveCarViewer removed — replaced by real automotive photo gallery
import BookingModal from '../../components/booking/BookingModal';
import Rating from '../../components/common/Rating';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import CarCard from '../../components/car/CarCard';
import { MOCK_REVIEWS } from '../../data/mockReviews';
import {
  ShieldCheck,
  Zap,
  Gauge,
  Fuel,
  Users,
  Calendar,
  Clock,
  Heart,
  Share2,
  MapPin,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Info,
  Award,
  Lock,
  Flame,
  KeyRound
} from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function CarDetails() {
  const { id } = useParams();
  const { getCarById, cars, isFavorite, toggleFavorite } = useCars();
  const { isAuthenticated } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [activeMediaTab, setActiveMediaTab] = useState('photos'); // photos, allphotos
  const [bookingModalOpen, setBookingModalOpen] = useState(false);

  // Quick booking card state
  const [bookingDays, setBookingDays] = useState(3);
  const [startDate, setStartDate] = useState('2026-09-02');
  const [endDate, setEndDate] = useState('2026-09-05');

  const car = getCarById(id) || cars[0];
  const favorite = isFavorite(car.id);
  const similarCars = cars.filter(c => c.id !== car.id && (c.category === car.category || c.location === car.location)).slice(0, 3);
  const [carReviews, setCarReviews] = useState(
    MOCK_REVIEWS.filter(r => r.carId === car.id || r.carId === 'car-1')
  );

  useEffect(() => {
    if (!isSupabaseConfigured || !car?.id) return;
    let active = true;
    reviewService
      .getCarReviews(car.id)
      .then((reviews) => { if (active) setCarReviews(reviews); })
      .catch((err) => console.error('Failed to load reviews', err));
    return () => { active = false; };
  }, [car?.id, isSupabaseConfigured]);

  // Calculations
  const baseRate = car.pricePerDay * bookingDays;
  const serviceFee = Math.round(baseRate * 0.05);
  const taxGst = Math.round((baseRate + serviceFee) * 0.18);
  const totalEstimate = baseRate + serviceFee + taxGst;

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href);
    addToast({
      title: 'Link Copied',
      message: 'Vehicle URL copied to your clipboard!',
      type: 'info'
    });
  };

  const handleOpenBooking = () => {
    setBookingModalOpen(true);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 space-y-12">
      {/* Top Breadcrumbs & Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-2 text-xs text-slate-400">
          <Link to="/" className="hover:text-white transition-colors">Home</Link>
          <span>/</span>
          <Link to="/explore" className="hover:text-white transition-colors">Fleet</Link>
          <span>/</span>
          <span className="text-cyan-400 font-bold">{car.brand} {car.model}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="p-2.5 rounded-xl bg-dark-900 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors flex items-center gap-1.5 text-xs font-semibold"
          >
            <Share2 className="w-4 h-4" />
            <span className="hidden sm:inline">Share</span>
          </button>

          <button
            onClick={() => toggleFavorite(car.id)}
            className={`p-2.5 rounded-xl border backdrop-blur-md transition-all text-xs font-semibold flex items-center gap-1.5 ${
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

      {/* Main Title & Rating Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-2">
            <Badge variant="cyan" size="sm">{car.category}</Badge>
            {car.isSuperhost && <Badge variant="superhost" size="sm">SUPERHOST FLEET</Badge>}
            {car.instantBook && <Badge variant="emerald" size="sm">INSTANT BOOK</Badge>}
          </div>

          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight font-display">
            {car.brand} {car.model}
          </h1>

          <p className="text-sm sm:text-base text-slate-300 mt-1 font-medium flex items-center gap-2">
            <span>{car.year} Model</span>
            <span>•</span>
            <span className="flex items-center gap-1 text-cyan-400">
              <MapPin className="w-4 h-4" />
              {car.address || car.location}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-4 bg-dark-900/80 p-3 rounded-2xl border border-white/10">
          <Rating rating={car.rating} reviewsCount={car.reviewCount} size="lg" />
          <div className="h-6 w-px bg-white/10" />
          <span className="text-xs text-slate-400 font-mono">
            {car.tripCount} Trips Completed
          </span>
        </div>
      </div>

      {/* Media Selector: Gallery / All Photos */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-white/10 pb-3">
          <button
            onClick={() => setActiveMediaTab('photos')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeMediaTab === 'photos'
                ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                : 'bg-dark-900 border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            HD Photo Gallery ({car.images?.length || 3})
          </button>

          <button
            onClick={() => setActiveMediaTab('allphotos')}
            className={`flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold transition-all ${
              activeMediaTab === 'allphotos'
                ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                : 'bg-dark-900 border border-white/10 text-slate-400 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>All Photos (Grid)</span>
          </button>
        </div>

        {activeMediaTab === 'photos' ? (
          <ImageGallery images={car.images} carName={`${car.brand} ${car.model}`} />
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {(car.images || []).map((img, idx) => (
              <div key={idx} className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-white/10 group cursor-pointer">
                <img
                  src={img}
                  alt={`${car.brand} ${car.model} photo ${idx + 1}`}
                  className="w-full h-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Main Details Grid: Left Information + Right Sticky Booking Box */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
        {/* Left Column: Specs, Host, Features, Reviews */}
        <div className="lg:col-span-8 space-y-10">
          {/* Key Specifications Grid */}
          <div className="p-6 rounded-2xl bg-dark-900/70 border border-white/10 backdrop-blur-xl">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 flex items-center gap-2">
              <Gauge className="w-4 h-4 text-cyan-400" />
              <span>Technical Performance Specifications</span>
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-3.5 rounded-xl bg-dark-950/60 border border-white/5">
                <span className="text-[10px] text-slate-400 uppercase block font-mono">Horsepower</span>
                <span className="text-base font-extrabold text-white font-display">{car.horsepower || '443 HP'}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-dark-950/60 border border-white/5">
                <span className="text-[10px] text-slate-400 uppercase block font-mono">0-100 km/h</span>
                <span className="text-base font-extrabold text-cyan-400 font-display">{car.acceleration || '3.5s'}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-dark-950/60 border border-white/5">
                <span className="text-[10px] text-slate-400 uppercase block font-mono">Top Speed</span>
                <span className="text-base font-extrabold text-white font-display">{car.topSpeed || '308 km/h'}</span>
              </div>
              <div className="p-3.5 rounded-xl bg-dark-950/60 border border-white/5">
                <span className="text-[10px] text-slate-400 uppercase block font-mono">Fuel / Range</span>
                <span className="text-base font-extrabold text-white font-display">{car.mileage || '9.2 km/l'}</span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 mt-4 pt-4 border-t border-white/5 text-xs text-slate-300">
              <div>
                <span className="text-slate-500 block text-[10px] uppercase">Transmission</span>
                <strong>{car.transmission}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase">Fuel Type</span>
                <strong>{car.fuel}</strong>
              </div>
              <div>
                <span className="text-slate-500 block text-[10px] uppercase">Seating</span>
                <strong>{car.seats} Adult Passengers</strong>
              </div>
            </div>
          </div>

          {/* Vehicle Description */}
          <div className="space-y-3">
            <h3 className="text-lg font-bold text-white tracking-tight font-display">
              About this Vehicle
            </h3>
            <p className="text-sm text-slate-300 leading-relaxed">
              {car.description}
            </p>
          </div>

          {/* Included Luxury Features */}
          <div className="space-y-4">
            <h3 className="text-lg font-bold text-white tracking-tight font-display">
              Included Luxury Features & Equipment
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {car.features?.map((feat, idx) => (
                <div key={idx} className="flex items-center gap-2.5 p-3 rounded-xl bg-dark-900/50 border border-white/5 text-xs text-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-cyan-400 shrink-0" />
                  <span>{feat}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Host Profile Card */}
          <div className="p-6 rounded-2xl bg-dark-900/70 border border-white/10 backdrop-blur-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                <img
                  src={car.host?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"}
                  alt={car.host?.name}
                  className="w-14 h-14 rounded-2xl object-cover border-2 border-cyan-500/40"
                />
                <div>
                  <div className="flex items-center gap-2">
                    <h4 className="text-base font-bold text-white">{car.host?.name}</h4>
                    {car.host?.isSuperhost && <Badge variant="superhost" size="sm">SUPERHOST</Badge>}
                  </div>
                  <p className="text-xs text-slate-400 mt-0.5">{car.host?.joinDate} • {car.host?.totalTrips} Total Hosted Trips</p>
                </div>
              </div>

              <div className="flex items-center gap-4 text-xs font-mono">
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">Response</span>
                  <span className="text-emerald-400 font-bold">{car.host?.responseRate || '99%'}</span>
                </div>
                <div>
                  <span className="text-slate-500 block text-[10px] uppercase">Time</span>
                  <span className="text-white font-bold">{car.host?.responseTime || '< 10 mins'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Guidelines & Safety */}
          <div className="p-6 rounded-2xl bg-dark-900/40 border border-white/10 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Rental Guidelines & Protection Policy</span>
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {car.guidelines || "Valid Indian Driving License and government-issued ID required. Vehicle must be returned in similar cleanliness and fuel state."}
            </p>
          </div>

          {/* Verified Guest Reviews */}
          <div className="space-y-4 pt-4 border-t border-white/10">
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-white font-display">
                Guest Reviews & Ratings ({carReviews.length})
              </h3>
              <Rating rating={car.rating} reviewsCount={car.reviewCount} />
            </div>

            <div className="space-y-3">
              {carReviews.map(rev => (
                <div key={rev.id} className="p-4 rounded-xl bg-dark-900/60 border border-white/5 space-y-2">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2.5">
                      <img
                        src={rev.authorAvatar}
                        alt={rev.authorName}
                        className="w-7 h-7 rounded-full object-cover"
                      />
                      <div>
                        <span className="text-xs font-bold text-white block">{rev.authorName}</span>
                        <span className="text-[10px] text-slate-400">{rev.date} • {rev.tripType}</span>
                      </div>
                    </div>
                    <Rating rating={rev.rating} showCount={false} size="sm" />
                  </div>
                  <p className="text-xs text-slate-300 leading-relaxed">{rev.comment}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right Sticky Booking Pricing Card */}
        <div className="lg:col-span-4 sticky top-28">
          <div className="p-6 rounded-3xl bg-dark-900 border border-white/15 backdrop-blur-2xl shadow-2xl space-y-6">
            {/* Price Per Day */}
            <div className="flex items-baseline justify-between pb-4 border-b border-white/10">
              <div>
                <span className="text-3xl font-black text-white font-display">
                  ₹{car.pricePerDay.toLocaleString('en-IN')}
                </span>
                <span className="text-xs text-slate-400 ml-1">/ day</span>
              </div>
              <Badge variant="cyan" size="sm">BEST RATE</Badge>
            </div>

            {/* Dates Selection */}
            <div className="space-y-3">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block">
                Trip Dates
              </label>
              <div className="grid grid-cols-2 gap-2">
                <div className="p-3 rounded-xl bg-dark-950 border border-white/10">
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">Start</span>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
                  />
                </div>
                <div className="p-3 rounded-xl bg-dark-950 border border-white/10">
                  <span className="text-[10px] text-slate-500 uppercase block font-mono">End</span>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-transparent text-xs font-bold text-white focus:outline-none cursor-pointer"
                  />
                </div>
              </div>
            </div>

            {/* Price Itemization Breakdown */}
            <div className="space-y-2.5 text-xs text-slate-300 pt-2 border-t border-white/10">
              <div className="flex justify-between">
                <span>₹{car.pricePerDay.toLocaleString('en-IN')} × {bookingDays} Days</span>
                <span className="font-mono font-semibold">₹{baseRate.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>Platform Concierge & Guarantee (5%)</span>
                <span className="font-mono font-semibold">₹{serviceFee.toLocaleString('en-IN')}</span>
              </div>
              <div className="flex justify-between">
                <span>GST Tax (18%)</span>
                <span className="font-mono font-semibold">₹{taxGst.toLocaleString('en-IN')}</span>
              </div>

              <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
                <span className="text-sm font-bold text-white">Estimated Total</span>
                <span className="text-2xl font-black text-cyan-400 font-display">
                  ₹{totalEstimate.toLocaleString('en-IN')}
                </span>
              </div>
            </div>

            {/* Primary Action Button */}
            <Button
              variant="primary"
              size="lg"
              className="w-full shadow-glow-cyan font-bold"
              icon={KeyRound}
              onClick={handleOpenBooking}
            >
              Reserve Now
            </Button>

            <p className="text-[11px] text-slate-400 text-center flex items-center justify-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-emerald-400" /> Free cancellation up to 24 hours prior
            </p>
          </div>
        </div>
      </div>

      {/* Similar Recommended Cars */}
      {similarCars.length > 0 && (
        <div className="pt-12 border-t border-white/10 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold text-white font-display">
              Similar Vehicles in Fleet
            </h3>
            <Link to="/explore" className="text-xs font-bold text-cyan-400 hover:underline">
              View All &rarr;
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {similarCars.map(sc => (
              <CarCard key={sc.id} car={sc} enable3DTilt={false} />
            ))}
          </div>
        </div>
      )}

      {/* Interactive Booking Modal */}
      <BookingModal
        isOpen={bookingModalOpen}
        onClose={() => setBookingModalOpen(false)}
        car={car}
      />
    </div>
  );
}

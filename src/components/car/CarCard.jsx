import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Gauge, Fuel, MapPin, Zap, ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCars } from '../../context/CarContext';
import Rating from '../common/Rating';
import Badge from '../common/Badge';
import Vehicle3DCard from '../3d/Vehicle3DCard';

export default function CarCard({ car, enable3DTilt = true }) {
  const { isFavorite, toggleFavorite } = useCars();
  const favorite = isFavorite(car.id);
  const [isHovered, setIsHovered] = useState(false);

  const cover = car.images?.[0] || 'https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80';

  const cardContent = (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group relative rounded-2xl bg-dark-900/50 border border-white/[0.07] overflow-hidden backdrop-blur-xl transition-all duration-500 hover:border-cyan-500/25 hover:shadow-card-hover flex flex-col h-full"
    >
      {/* ── Image ─────────────────────────────────────────── */}
      <div className="relative aspect-[16/11] overflow-hidden bg-dark-950 car-zoom">
        <img
          src={cover}
          alt={`${car.brand} ${car.model}`}
          loading="lazy"
          className="w-full h-full object-cover object-center will-change-transform"
        />

        {/* Gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950/95 via-dark-950/15 to-black/40 pointer-events-none" />

        {/* Top badges */}
        <div className="absolute top-3 left-3 z-10 flex flex-wrap items-center gap-1.5">
          <Badge
            variant={
              car.category === 'Supercar' ? 'rose' :
              car.category === 'Electric' ? 'cyan' :
              car.category === 'Luxury' ? 'indigo' :
              car.category === 'Off-Road' ? 'emerald' : 'slate'
            }
            size="sm"
          >
            {car.category}
          </Badge>
          {car.isSuperhost && (
            <Badge variant="superhost" size="sm">SUPERHOST</Badge>
          )}
        </div>

        {/* Favorite */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(car.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-20 ${
            favorite
              ? 'bg-rose-500/20 border border-rose-500/50 text-rose-400'
              : 'bg-dark-950/50 border border-white/15 text-slate-300 hover:text-white'
          }`}
          title={favorite ? "Remove from wishlist" : "Add to wishlist"}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`} />
        </motion.button>

        {/* Bottom strip */}
        <div className="absolute bottom-3 left-3 right-3 z-10 flex items-center justify-between text-[11px] font-medium">
          <span className="flex items-center gap-1.5 bg-dark-950/70 px-2.5 py-1 rounded-full border border-white/10 backdrop-blur-sm text-slate-200">
            <MapPin className="w-3 h-3 text-cyan-400" />
            {car.location}
          </span>
          {car.acceleration && (
            <span className="flex items-center gap-1.5 bg-dark-950/70 px-2.5 py-1 rounded-full border border-white/10 backdrop-blur-sm font-mono text-cyan-300">
              <Zap className="w-3 h-3 text-cyan-400" />
              {car.acceleration}
            </span>
          )}
        </div>

        {/* Hover "VIEW" indicator */}
        <div className="absolute inset-x-0 bottom-0 z-10 flex justify-center pb-4 opacity-0 translate-y-3 transition-all duration-500 ease-smooth group-hover:opacity-100 group-hover:translate-y-0 pointer-events-none">
          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.16em] text-dark-950 bg-cyan-400/95 backdrop-blur px-4 py-1.5 rounded-full">
            View Vehicle <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </div>

      {/* ── Body ───────────────────────────────────────────── */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="kicker text-cyan-400 block">{car.brand}</span>
              <h3 className="display text-lg text-white group-hover:text-cyan-300 transition-colors line-clamp-1">
                {car.model}
              </h3>
            </div>
            <Rating rating={car.rating} reviewsCount={car.reviewCount} size="sm" />
          </div>

          {/* Specs */}
          <div className="flex items-center gap-4 py-3 mt-2 border-t border-white/[0.06] text-[11px] text-slate-400">
            <span className="flex items-center gap-1.5 truncate">
              <Gauge className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="truncate">{car.transmission}</span>
            </span>
            <span className="flex items-center gap-1.5 truncate">
              <Fuel className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="truncate">{car.fuel}</span>
            </span>
            <span className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              {car.seats} Seats
            </span>
          </div>
        </div>

        {/* Price */}
        <div className="pt-2 flex items-baseline justify-between">
          <div>
            <span className="display text-xl text-white tracking-tight">
              ₹{car.pricePerDay.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-slate-500 ml-1">/ day</span>
          </div>
          <span className="text-[11px] font-bold uppercase tracking-[0.14em] text-slate-400 group-hover:text-cyan-300 group-hover:translate-x-0.5 transition-all duration-300 inline-flex items-center gap-1">
            Book Ride <ArrowUpRight className="w-3 h-3" />
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <Link to={`/car/${car.id}`} className="block h-full">
      {enable3DTilt ? (
        <Vehicle3DCard className="h-full">{cardContent}</Vehicle3DCard>
      ) : (
        cardContent
      )}
    </Link>
  );
}
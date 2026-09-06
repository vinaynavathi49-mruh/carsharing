import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Heart, Users, Gauge, Fuel, Zap, MapPin, Sparkles, ShieldCheck, ArrowRight, Play } from 'lucide-react';
import { motion } from 'framer-motion';
import { useCars } from '../../context/CarContext';
import Rating from '../common/Rating';
import Badge from '../common/Badge';
import Vehicle3DCard from '../3d/Vehicle3DCard';

export default function CarCard({ car, enable3DTilt = true }) {
  const { isFavorite, toggleFavorite } = useCars();
  const favorite = isFavorite(car.id);
  const [isHovered, setIsHovered] = useState(false);

  const cardContent = (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="group rounded-3xl bg-dark-900/80 border border-white/10 overflow-hidden backdrop-blur-xl transition-all duration-300 hover:border-cyan-500/40 hover:shadow-glow-cyan flex flex-col h-full relative"
    >
      {/* Image Container with Dynamic Movement on Hover */}
      <div className="relative aspect-[16/10] overflow-hidden bg-dark-950">
        <motion.img
          src={car.images?.[0] || "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=800&q=80"}
          alt={`${car.brand} ${car.model}`}
          animate={{
            scale: isHovered ? 1.08 : 1.0,
            x: isHovered ? 4 : 0,
            y: isHovered ? -2 : 0,
          }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="w-full h-full object-cover object-center will-change-transform"
          loading="lazy"
        />

        {/* Ambient Moving Shimmer Light Sweep on Hover */}
        {isHovered && (
          <motion.div
            initial={{ x: '-100%' }}
            animate={{ x: '200%' }}
            transition={{ duration: 1.2, repeat: Infinity, ease: 'linear' }}
            className="absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent pointer-events-none skew-x-12"
          />
        )}

        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950/90 via-transparent to-black/30 pointer-events-none" />

        {/* Top Badges */}
        <div className="absolute top-3 left-3 flex flex-wrap items-center gap-1.5 z-10">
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
            <Badge variant="superhost" size="sm">
              SUPERHOST
            </Badge>
          )}
        </div>

        {/* Favorite Heart Button with Scale Animation */}
        <motion.button
          whileTap={{ scale: 0.85 }}
          onClick={(e) => {
            e.preventDefault();
            e.stopPropagation();
            toggleFavorite(car.id);
          }}
          className={`absolute top-3 right-3 p-2 rounded-full backdrop-blur-md transition-all z-20 ${
            favorite
              ? 'bg-rose-500/20 border border-rose-500/50 text-rose-400 scale-110'
              : 'bg-dark-950/60 border border-white/15 text-slate-300 hover:text-white hover:scale-105'
          }`}
          title={favorite ? "Remove from wishlist" : "Add to wishlist"}
          aria-label="Toggle Wishlist"
        >
          <Heart className={`w-4 h-4 ${favorite ? 'fill-rose-500 text-rose-500' : ''}`} />
        </motion.button>

        {/* Bottom City and Acceleration Strip */}
        <div className="absolute bottom-2.5 left-3 right-3 flex items-center justify-between text-xs text-slate-300 font-medium">
          <span className="flex items-center gap-1 bg-dark-950/80 px-2.5 py-0.5 rounded-lg border border-white/10 backdrop-blur-sm text-[11px]">
            <MapPin className="w-3 h-3 text-cyan-400" />
            {car.location}
          </span>

          {car.acceleration && (
            <span className="flex items-center gap-1 bg-dark-950/80 px-2.5 py-0.5 rounded-lg border border-white/10 backdrop-blur-sm text-[11px] font-mono text-cyan-300">
              <Zap className="w-3 h-3 text-cyan-400" />
              {car.acceleration}
            </span>
          )}
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Header Title & Rating */}
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[11px] font-bold text-cyan-400 uppercase tracking-wider block">
                {car.brand}
              </span>
              <h3 className="text-base sm:text-lg font-extrabold text-white group-hover:text-cyan-300 transition-colors line-clamp-1 font-display">
                {car.model}
              </h3>
            </div>
            <Rating rating={car.rating} reviewsCount={car.reviewCount} size="sm" />
          </div>

          {/* Quick Specs Grid with Micro-Transitions */}
          <div className="grid grid-cols-3 gap-2 py-3 my-2 border-y border-white/5 text-[11px] text-slate-400">
            <div className="flex items-center gap-1.5 truncate">
              <Gauge className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="truncate">{car.transmission}</span>
            </div>
            <div className="flex items-center gap-1.5 truncate">
              <Fuel className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span className="truncate">{car.fuel}</span>
            </div>
            <div className="flex items-center gap-1.5">
              <Users className="w-3.5 h-3.5 text-slate-500 shrink-0" />
              <span>{car.seats} Seats</span>
            </div>
          </div>
        </div>

        {/* Pricing Footer with Arrow Glide */}
        <div className="pt-2 flex items-baseline justify-between">
          <div>
            <span className="text-lg sm:text-xl font-extrabold text-white tracking-tight font-display">
              ₹{car.pricePerDay.toLocaleString('en-IN')}
            </span>
            <span className="text-xs text-slate-400 ml-1">/ day</span>
          </div>

          <span className="text-xs font-bold text-cyan-400 group-hover:translate-x-1.5 transition-transform inline-flex items-center gap-1">
            Book Ride &rarr;
          </span>
        </div>
      </div>
    </div>
  );

  return (
    <Link to={`/car/${car.id}`} className="block h-full">
      {enable3DTilt ? (
        <Vehicle3DCard className="h-full">
          {cardContent}
        </Vehicle3DCard>
      ) : (
        cardContent
      )}
    </Link>
  );
}

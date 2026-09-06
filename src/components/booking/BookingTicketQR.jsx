import React from 'react';
import { QrCode, ShieldCheck, MapPin, Calendar, User, KeyRound, CheckCircle2, Car } from 'lucide-react';
import Badge from '../common/Badge';

export default function BookingTicketQR({ booking }) {
  if (!booking) return null;

  return (
    <div className="rounded-2xl bg-gradient-to-b from-dark-900 via-dark-900 to-dark-950 border border-white/15 p-6 shadow-2xl relative overflow-hidden">
      {/* Top Banner */}
      <div className="flex items-center justify-between pb-4 border-b border-white/10">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-cyan-500/20 border border-cyan-500/40 flex items-center justify-center text-cyan-400">
            <Car className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-widest block">
              Digital Vehicle Pass
            </span>
            <span className="text-sm font-bold text-white font-mono">
              #{booking.id}
            </span>
          </div>
        </div>
        <Badge variant="emerald" size="sm" dot>
          {booking.status || 'CONFIRMED'}
        </Badge>
      </div>

      {/* Main Ticket Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 py-5 border-b border-dashed border-white/15">
        {/* Car Details */}
        <div className="md:col-span-2 space-y-4">
          <div className="flex items-center gap-4">
            <img
              src={booking.carImage}
              alt={booking.carName}
              className="w-20 h-16 rounded-xl object-cover border border-white/10 shrink-0"
            />
            <div>
              <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider">
                {booking.carBrand}
              </span>
              <h4 className="text-base font-extrabold text-white">
                {booking.carName}
              </h4>
              <p className="text-xs text-slate-400 mt-0.5 flex items-center gap-1">
                <MapPin className="w-3 h-3 text-cyan-400" />
                {booking.pickupLocation}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs bg-dark-950/60 p-3.5 rounded-xl border border-white/5">
            <div>
              <span className="text-[10px] text-slate-400 uppercase block">Pickup Date</span>
              <span className="font-bold text-white">{booking.startDate}</span>
              <span className="text-[10px] text-slate-400 block">{booking.startTime || '10:00 AM'}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase block">Return Date</span>
              <span className="font-bold text-white">{booking.endDate}</span>
              <span className="text-[10px] text-slate-400 block">{booking.endTime || '07:00 PM'}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-400 uppercase block">Duration</span>
              <span className="font-bold text-cyan-300">{booking.days} Days Total</span>
            </div>
          </div>
        </div>

        {/* QR Code Pass */}
        <div className="flex flex-col items-center justify-center p-4 rounded-xl bg-white text-dark-950 text-center">
          {/* Simulated High-Def QR Box */}
          <div className="w-28 h-28 border-4 border-dark-950 p-1 flex items-center justify-center relative">
            <QrCode className="w-full h-full text-dark-950" />
          </div>
          <span className="text-[9px] font-mono font-bold tracking-widest mt-2 uppercase text-slate-800">
            Scan at Pickup
          </span>
          <span className="text-[8px] font-mono text-slate-500">
            Host Code: {booking.id.replace('DS-BK-', 'PIN-')}
          </span>
        </div>
      </div>

      {/* Host & Insurance strip */}
      <div className="pt-4 flex flex-wrap items-center justify-between gap-3 text-xs">
        <div className="flex items-center gap-2">
          <img
            src={booking.hostAvatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80"}
            alt={booking.hostName}
            className="w-6 h-6 rounded-full object-cover border border-cyan-500/40"
          />
          <span className="text-slate-300">
            Host: <strong className="text-white">{booking.hostName}</strong> ({booking.hostPhone || '+91 98765 43210'})
          </span>
        </div>

        <div className="flex items-center gap-1.5 text-emerald-400 font-semibold text-[11px]">
          <ShieldCheck className="w-4 h-4" />
          <span>₹50 Lakh DriveShare Protection Active</span>
        </div>
      </div>
    </div>
  );
}

import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useBookings } from '../../context/BookingContext';
import BookingTicketQR from '../../components/booking/BookingTicketQR';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Kicker } from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import {
  ArrowLeft,
  MapPin,
  Calendar,
  Clock,
  ShieldCheck,
  CreditCard,
  PhoneCall,
  MessageSquare,
  FileText,
  Car
} from 'lucide-react';

const STATUS_BADGE = {
  CONFIRMED: 'emerald',
  ACTIVE: 'emerald',
  COMPLETED: 'slate',
  CANCELLED: 'rose',
};
const badgeVariant = (status) => STATUS_BADGE[status] || 'amber';

export default function BookingDetails() {
  const { id } = useParams();
  const { getBookingById, bookings } = useBookings();
  const navigate = useNavigate();

  const booking = getBookingById(id) || bookings[0];

  if (!booking) {
    return (
      <div className="text-center py-16">
        <h2 className="text-xl font-bold text-white mb-2">Booking Not Found</h2>
        <Link to="/guest/bookings">
          <Button variant="primary" size="sm">Back to Bookings</Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-8">
      <Link
        to="/guest/bookings"
        className="group inline-flex items-center gap-2 text-xs font-semibold text-slate-400 hover:text-cyan-400 transition-colors uppercase tracking-wide border-b border-white/15 hover:border-cyan-400/50 pb-0.5 w-fit"
      >
        <ArrowLeft className="w-4 h-4 transition-transform duration-300 group-hover:-translate-x-0.5" />
        Back to My Bookings
      </Link>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <span className="kicker text-cyan-400">{booking.id}</span>
            <Badge variant={badgeVariant(booking.status)} size="sm">
              {booking.status}
            </Badge>
          </div>
          <h1 className="display text-3xl sm:text-4xl text-white tracking-tight flex items-center gap-3">
            <Car className="w-8 h-8 text-cyan-400/80 hidden sm:block" />
            Trip Summary: {booking.carName}
          </h1>
        </div>

        <div className="flex items-center gap-2">
          <Link to="/guest/messages">
            <Button variant="outline" size="sm" icon={MessageSquare}>
              Chat with Host
            </Button>
          </Link>
        </div>
      </div>

      <Reveal>
        <BookingTicketQR booking={booking} />
      </Reveal>

      <Reveal y={20}>
        <div className="p-6 sm:p-8 rounded-2xl glass-card space-y-5">
          <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div>
              <Kicker className="block mb-2">Itinerary</Kicker>
              <h3 className="display text-xl text-white tracking-tight">Journey Progression</h3>
            </div>
            <span className="kicker text-slate-500 hidden sm:block">{booking.days} Day Trip</span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="p-3.5 rounded-xl bg-cyan-500/[0.08] border border-cyan-500/25">
              <span className="kicker block mb-1">1. Reserved</span>
              <span className="text-xs font-bold text-white">Payment Confirmed</span>
            </div>
            <div className="p-3.5 rounded-xl bg-cyan-500/[0.08] border border-cyan-500/25">
              <span className="kicker block mb-1">2. Handover</span>
              <span className="text-xs font-bold text-white">Scan QR at Hub</span>
            </div>
            <div className="p-3.5 rounded-xl bg-dark-950/80 border border-white/5">
              <span className="kicker text-slate-400 block mb-1">3. Active Journey</span>
              <span className="text-xs font-bold text-white">24/7 Roadside Active</span>
            </div>
            <div className="p-3.5 rounded-xl bg-dark-950/80 border border-white/5">
              <span className="kicker text-slate-400 block mb-1">4. Completion</span>
              <span className="text-xs font-bold text-white">Deposit Auto-Released</span>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                <MapPin className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="kicker text-slate-500 block">Pickup Location</span>
                <span className="text-xs text-slate-300 truncate block">{booking.pickupLocation}</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                <Calendar className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="kicker text-slate-500 block">Pickup & Return</span>
                <span className="text-xs text-slate-300 block">{booking.startDate} &rarr; {booking.endDate}</span>
              </div>
            </div>
            <div className="flex items-center gap-2.5 min-w-0">
              <span className="w-9 h-9 rounded-full bg-cyan-500/10 border border-cyan-500/20 text-cyan-400 flex items-center justify-center shrink-0">
                <Clock className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="kicker text-slate-500 block">Handover Time</span>
                <span className="text-xs text-slate-300 block">{booking.startTime || '10:00 AM'} &rarr; {booking.endTime || '07:00 PM'}</span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <Reveal y={20}>
        <div className="p-6 sm:p-8 rounded-2xl glass-card space-y-5">
          <div className="flex items-end justify-between gap-4 border-b border-white/[0.08] pb-4">
            <div>
              <Kicker className="block mb-2">Fare Itemization</Kicker>
              <h3 className="display text-xl text-white tracking-tight">Payment Receipt & Charges</h3>
            </div>
            <CreditCard className="w-5 h-5 text-cyan-400/80 hidden sm:block" />
          </div>

          <div className="space-y-2.5 text-xs text-slate-300">
            <div className="flex justify-between items-center py-1">
              <span className="inline-flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 text-slate-400 flex items-center justify-center">
                  <Car className="w-3.5 h-3.5" />
                </span>
                Base Fare ({booking.days} Days)
              </span>
              <span className="font-mono font-bold">₹{booking.baseFare?.toLocaleString('en-IN') || (booking.pricePerDay * booking.days).toLocaleString('en-IN')}</span>
            </div>
            <div className="flex justify-between items-center border-t border-white/[0.06] pt-2.5">
              <span className="inline-flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 text-slate-400 flex items-center justify-center">
                  <FileText className="w-3.5 h-3.5" />
                </span>
                Platform Service Fee
              </span>
              <span className="font-mono">₹{booking.serviceFee?.toLocaleString('en-IN') || '2,500'}</span>
            </div>
            <div className="flex justify-between items-center border-t border-white/[0.06] pt-2.5">
              <span className="inline-flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg border border-emerald-500/20 bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                  <ShieldCheck className="w-3.5 h-3.5" />
                </span>
                {booking.protectionTier || 'Standard Insurance'}
              </span>
              <span className="font-mono">₹{booking.protectionFee?.toLocaleString('en-IN') || '1,800'}</span>
            </div>
            <div className="flex justify-between items-center border-t border-white/[0.06] pt-2.5">
              <span className="inline-flex items-center gap-2">
                <span className="w-7 h-7 rounded-lg bg-white/[0.04] border border-white/10 text-slate-400 flex items-center justify-center">
                  <CreditCard className="w-3.5 h-3.5" />
                </span>
                GST Tax (18%)
              </span>
              <span className="font-mono">₹{booking.taxGst?.toLocaleString('en-IN') || '7,200'}</span>
            </div>

            <div className="pt-4 border-t border-white/10 flex justify-between items-baseline">
              <span className="text-sm font-bold text-white">Total Amount Paid</span>
              <span className="display text-2xl text-cyan-400 tracking-tight">
                ₹{booking.totalAmount?.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
            <span>Payment via {booking.paymentMethod || 'UPI (Google Pay)'} • Transaction ID: {booking.transactionId || 'TXN-9812903'}</span>
            <button
              onClick={() => alert("Invoice PDF download initiated!")}
              className="text-cyan-400 hover:underline flex items-center gap-1.5 font-bold"
            >
              <FileText className="w-3.5 h-3.5" /> Download Tax Invoice
            </button>
          </div>
        </div>
      </Reveal>
    </div>
  );
}
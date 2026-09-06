import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { useBookings } from '../../context/BookingContext';
import BookingTicketQR from '../../components/booking/BookingTicketQR';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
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
      {/* Back Button */}
      <Link
        to="/guest/bookings"
        className="inline-flex items-center gap-2 text-xs font-bold text-slate-400 hover:text-white transition-colors"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to My Bookings</span>
      </Link>

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-mono text-cyan-400 font-bold uppercase">#{booking.id}</span>
            <Badge
              variant={booking.status === 'CONFIRMED' ? 'cyan' : booking.status === 'COMPLETED' ? 'emerald' : 'rose'}
              size="sm"
            >
              {booking.status}
            </Badge>
          </div>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display mt-1">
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

      {/* Digital QR Boarding Pass Component */}
      <BookingTicketQR booking={booking} />

      {/* Trip Timeline Progression */}
      <div className="p-6 rounded-2xl bg-dark-900/70 border border-white/10 space-y-4">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider">
          Journey Progression
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-4">
          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
            <span className="text-[10px] font-bold text-cyan-400 block uppercase">1. Reserved</span>
            <span className="text-xs font-bold text-white">Payment Confirmed</span>
          </div>
          <div className="p-3 rounded-xl bg-cyan-500/10 border border-cyan-500/30">
            <span className="text-[10px] font-bold text-cyan-400 block uppercase">2. Handover</span>
            <span className="text-xs font-bold text-white">Scan QR at Hub</span>
          </div>
          <div className="p-3 rounded-xl bg-dark-950 border border-white/5 opacity-70">
            <span className="text-[10px] font-bold text-slate-400 block uppercase">3. Active Journey</span>
            <span className="text-xs font-bold text-white">24/7 Roadside Active</span>
          </div>
          <div className="p-3 rounded-xl bg-dark-950 border border-white/5 opacity-70">
            <span className="text-[10px] font-bold text-slate-400 block uppercase">4. Completion</span>
            <span className="text-xs font-bold text-white">Deposit Auto-Released</span>
          </div>
        </div>
      </div>

      {/* Payment & Invoice Breakdown */}
      <div className="p-6 rounded-2xl bg-dark-900/70 border border-white/10 space-y-4">
        <h3 className="text-xs font-bold text-white uppercase tracking-wider pb-2 border-b border-white/10">
          Payment Receipt & Fare Itemization
        </h3>

        <div className="space-y-2 text-xs text-slate-300">
          <div className="flex justify-between">
            <span>Base Fare ({booking.days} Days)</span>
            <span className="font-mono font-bold">₹{booking.baseFare?.toLocaleString('en-IN') || (booking.pricePerDay * booking.days).toLocaleString('en-IN')}</span>
          </div>
          <div className="flex justify-between">
            <span>Platform Service Fee</span>
            <span className="font-mono">₹{booking.serviceFee?.toLocaleString('en-IN') || '2,500'}</span>
          </div>
          <div className="flex justify-between">
            <span>{booking.protectionTier || 'Standard Insurance'}</span>
            <span className="font-mono">₹{booking.protectionFee?.toLocaleString('en-IN') || '1,800'}</span>
          </div>
          <div className="flex justify-between">
            <span>GST Tax (18%)</span>
            <span className="font-mono">₹{booking.taxGst?.toLocaleString('en-IN') || '7,200'}</span>
          </div>

          <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
            <span className="text-sm font-bold text-white">Total Amount Paid</span>
            <span className="text-xl font-black text-cyan-400 font-display">
              ₹{booking.totalAmount?.toLocaleString('en-IN')}
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-white/10 flex items-center justify-between text-xs text-slate-400">
          <span>Payment via {booking.paymentMethod || 'UPI (Google Pay)'} • Transaction ID: {booking.transactionId || 'TXN-9812903'}</span>
          <button
            onClick={() => alert("Invoice PDF download initiated!")}
            className="text-cyan-400 hover:underline flex items-center gap-1 font-bold"
          >
            <FileText className="w-3.5 h-3.5" /> Download Tax Invoice
          </button>
        </div>
      </div>
    </div>
  );
}

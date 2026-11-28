import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import { useToast } from '../../context/ToastContext';
import confetti from 'canvas-confetti';
import { motion } from 'framer-motion';
import Modal from '../common/Modal';
import Button from '../common/Button';
import Badge from '../common/Badge';
import BookingTicketQR from './BookingTicketQR';
import {
  Calendar,
  Clock,
  MapPin,
  ShieldCheck,
  CreditCard,
  CheckCircle2,
  AlertCircle,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Zap,
} from 'lucide-react';

export default function BookingModal({ isOpen, onClose, car }) {
  const { currentUser, isAuthenticated } = useAuth();
  const { createBooking } = useBookings();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [step, setStep] = useState(1);
  const [startDate, setStartDate] = useState('2026-09-02');
  const [endDate, setEndDate] = useState('2026-09-05');
  const [startTime, setStartTime] = useState('10:00 AM');
  const [endTime, setEndTime] = useState('07:00 PM');
  const [pickupType, setPickupType] = useState('hub'); // hub, delivery
  const [deliveryAddress, setDeliveryAddress] = useState('Indiranagar, Bengaluru');
  const [protectionTier, setProtectionTier] = useState('premium'); // standard, premium
  const [paymentMethod, setPaymentMethod] = useState('upi'); // upi, card, netbanking
  const [isProcessing, setIsProcessing] = useState(false);
  const [confirmedBooking, setConfirmedBooking] = useState(null);

  if (!car) return null;

  // Calculate days difference
  const start = new Date(startDate);
  const end = new Date(endDate);
  const diffTime = Math.max(1, Math.ceil((end - start) / (1000 * 60 * 60 * 24)));
  const days = isNaN(diffTime) || diffTime <= 0 ? 3 : diffTime;

  // Fare calculations in INR
  const baseFare = car.pricePerDay * days;
  const serviceFee = Math.round(baseFare * 0.05); // 5%
  const protectionFee = protectionTier === 'premium' ? 1500 * days : 600 * days;
  const deliveryFee = pickupType === 'delivery' ? 1200 : 0;
  const deposit = car.deposit || 20000;
  const subtotal = baseFare + serviceFee + protectionFee + deliveryFee;
  const taxGst = Math.round(subtotal * 0.18); // 18% GST
  const grandTotal = subtotal + taxGst;

  const handleNextStep = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handlePrevStep = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleConfirmPayment = async () => {
    setIsProcessing(true);

    const newBooking = await createBooking({
      carId: car.id,
      carName: `${car.brand} ${car.model}`,
      carBrand: car.brand,
      carImage: car.images?.[0],
      guestId: currentUser?.id || 'guest-1',
      guestName: currentUser?.name || 'Rahul Sharma',
      hostId: car.host?.id || 'host-1',
      hostName: car.host?.name || 'Vikramaditya Rao',
      hostPhone: car.host?.phone || '+91 99887 76655',
      hostAvatar: car.host?.avatar,
      startDate,
      endDate,
      startTime,
      endTime,
      days,
      pickupLocation: pickupType === 'delivery' ? deliveryAddress : car.address || car.location,
      pickupType: pickupType === 'delivery' ? 'Doorstep Delivery' : 'Hub Pickup',
      pricePerDay: car.pricePerDay,
      baseFare,
      serviceFee,
      protectionTier: protectionTier === 'premium' ? 'Premium (Zero Deductible)' : 'Standard Protection',
      protectionFee,
      refundableDeposit: deposit,
      deliveryFee,
      taxGst,
      totalAmount: grandTotal,
      paymentMethod: paymentMethod === 'upi' ? 'UPI (Google Pay / PhonePe)' : paymentMethod === 'card' ? 'Credit Card' : 'Net Banking',
      odometerStart: '12,400 km',
      fuelLevelStart: '100%'
    });

    setIsProcessing(false);

    if (!newBooking) {
      addToast({
        title: 'Booking failed',
        message: 'Unable to confirm this booking. It may already be booked, or your session expired.',
        type: 'error'
      });
      return;
    }

    setConfirmedBooking(newBooking);
    setStep(5);

    // Trigger Confetti Celebration
    try {
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.6 }
      });
    } catch (err) {
      console.log(err);
    }
  };

  const resetModal = () => {
    setStep(1);
    setConfirmedBooking(null);
    onClose();
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={resetModal}
      title={step === 5 ? "Booking Confirmed!" : `Reserve ${car.brand} ${car.model}`}
      subtitle={step === 5 ? "Your digital vehicle pass is ready" : `Step ${step} of 4: Complete your reservation`}
      maxWidth="max-w-3xl"
    >
      {/* Step Indicator Bar */}
      {step < 5 && (
        <div className="mb-6 pb-5 border-b border-white/10">
          <div className="relative flex items-center">
            <div className="absolute left-0 right-0 top-1/2 h-px bg-white/10" />
            {[
              { num: 1, label: 'Dates' },
              { num: 2, label: 'Options' },
              { num: 3, label: 'Review' },
              { num: 4, label: 'Payment' }
            ].map((s) => (
              <div key={s.num} className="relative flex-1 flex flex-col items-center gap-1.5">
                <div
                  className={`w-9 h-9 rounded-full flex items-center justify-center text-xs font-bold border backdrop-blur-sm transition-all duration-500 ${
                    step === s.num
                      ? 'bg-cyan-500 text-dark-950 border-cyan-400 shadow-glow-cyan'
                      : step > s.num
                      ? 'bg-emerald-500/15 text-emerald-300 border-emerald-500/40'
                      : 'bg-dark-900 text-slate-500 border-white/10'
                  }`}
                >
                  {step > s.num ? '✓' : s.num}
                </div>
                <span className={`kicker text-[9px] ${step === s.num ? 'text-white' : 'text-slate-500'}`}>
                  {s.label}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* STEP 1: DATES & HOURS */}
      {step === 1 && (
        <div className="space-y-5">
          <div className="flex items-center gap-4 p-4 rounded-xl bg-dark-950/60 border border-white/10">
            <img
              src={car.images?.[0]}
              alt={car.model}
              className="w-20 h-14 rounded-lg object-cover border border-white/10"
            />
            <div>
              <span className="text-xs font-bold text-cyan-400 uppercase">{car.brand}</span>
              <h4 className="text-base font-extrabold text-white">{car.model}</h4>
              <p className="text-xs text-slate-400">₹{car.pricePerDay.toLocaleString('en-IN')} / day in {car.location}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-dark-950/40 border border-white/10 space-y-3">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-cyan-400" />
                <span>Pickup Date & Time</span>
              </label>
              <input
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                className="w-full bg-dark-900 border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
              />
              <select
                value={startTime}
                onChange={(e) => setStartTime(e.target.value)}
                className="w-full bg-dark-900 border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
              >
                <option value="09:00 AM">09:00 AM</option>
                <option value="10:00 AM">10:00 AM</option>
                <option value="12:00 PM">12:00 PM</option>
                <option value="02:00 PM">02:00 PM</option>
                <option value="06:00 PM">06:00 PM</option>
              </select>
            </div>

            <div className="p-4 rounded-xl bg-dark-950/40 border border-white/10 space-y-3">
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block flex items-center gap-1.5">
                <Calendar className="w-4 h-4 text-indigo-400" />
                <span>Return Date & Time</span>
              </label>
              <input
                type="date"
                value={endDate}
                onChange={(e) => setEndDate(e.target.value)}
                className="w-full bg-dark-900 border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
              />
              <select
                value={endTime}
                onChange={(e) => setEndTime(e.target.value)}
                className="w-full bg-dark-900 border border-white/15 rounded-lg px-3 py-2 text-xs text-white focus:outline-none focus:border-cyan-400 cursor-pointer"
              >
                <option value="10:00 AM">10:00 AM</option>
                <option value="01:00 PM">01:00 PM</option>
                <option value="05:00 PM">05:00 PM</option>
                <option value="07:00 PM">07:00 PM</option>
                <option value="09:00 PM">09:00 PM</option>
              </select>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-between text-xs">
            <span className="text-slate-300">Selected Rental Duration:</span>
            <span className="font-bold text-cyan-300 text-sm font-mono">{days} Days ({days * 24} Hours)</span>
          </div>
        </div>
      )}

      {/* STEP 2: PICKUP & PROTECTION */}
      {step === 2 && (
        <div className="space-y-5">
          {/* Pickup Method */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2.5">
              Pickup & Return Method
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setPickupType('hub')}
                className={`p-4 rounded-xl border text-left transition-all ${
                  pickupType === 'hub'
                    ? 'bg-cyan-500/15 border-cyan-500/50 shadow-glow-cyan'
                    : 'bg-dark-950/50 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Hub / Host Location</span>
                  <Badge variant="emerald" size="sm">FREE</Badge>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">{car.address || `${car.location} City Center Hub`}</p>
              </button>

              <button
                type="button"
                onClick={() => setPickupType('delivery')}
                className={`p-4 rounded-xl border text-left transition-all ${
                  pickupType === 'delivery'
                    ? 'bg-cyan-500/15 border-cyan-500/50 shadow-glow-cyan'
                    : 'bg-dark-950/50 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Doorstep Delivery</span>
                  <span className="text-xs font-mono font-bold text-cyan-400">+₹1,200</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">Car delivered to your hotel / residence</p>
              </button>
            </div>

            {pickupType === 'delivery' && (
              <div className="mt-3">
                <input
                  type="text"
                  placeholder="Enter your delivery address / hotel name"
                  value={deliveryAddress}
                  onChange={(e) => setDeliveryAddress(e.target.value)}
                  className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            )}
          </div>

          {/* Protection Plan */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2.5">
              Protection & Insurance Plan
            </label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setProtectionTier('standard')}
                className={`p-4 rounded-xl border text-left transition-all ${
                  protectionTier === 'standard'
                    ? 'bg-cyan-500/15 border-cyan-500/50 shadow-glow-cyan'
                    : 'bg-dark-950/50 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white">Standard Protection</span>
                  <span className="text-xs font-mono text-slate-300">₹600/day</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">₹15,000 max guest deductible in case of incident</p>
              </button>

              <button
                type="button"
                onClick={() => setProtectionTier('premium')}
                className={`p-4 rounded-xl border text-left transition-all ${
                  protectionTier === 'premium'
                    ? 'bg-cyan-500/15 border-cyan-500/50 shadow-glow-cyan'
                    : 'bg-dark-950/50 border-white/10 hover:border-white/20'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-white flex items-center gap-1">
                    <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                    Premium Zero-Deductible
                  </span>
                  <span className="text-xs font-mono font-bold text-cyan-400">₹1,500/day</span>
                </div>
                <p className="text-[11px] text-slate-400 mt-1">₹0 liability for accidental exterior damage & tyre protection</p>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* STEP 3: REVIEW FARE BREAKDOWN */}
      {step === 3 && (
        <div className="space-y-4">
          <div className="p-4 rounded-xl bg-dark-950/70 border border-white/10 space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider pb-2 border-b border-white/10">
              Fare Itemization (INR)
            </h4>

            <div className="flex justify-between text-xs text-slate-300">
              <span>Base Rate (₹{car.pricePerDay.toLocaleString('en-IN')} × {days} days)</span>
              <span className="font-mono font-semibold">₹{baseFare.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between text-xs text-slate-300">
              <span>DriveShare Platform & Concierge Fee (5%)</span>
              <span className="font-mono font-semibold">₹{serviceFee.toLocaleString('en-IN')}</span>
            </div>

            <div className="flex justify-between text-xs text-slate-300">
              <span>{protectionTier === 'premium' ? 'Premium Zero-Deductible Protection' : 'Standard Protection'}</span>
              <span className="font-mono font-semibold">₹{protectionFee.toLocaleString('en-IN')}</span>
            </div>

            {pickupType === 'delivery' && (
              <div className="flex justify-between text-xs text-slate-300">
                <span>Doorstep Delivery & Handover</span>
                <span className="font-mono font-semibold">₹{deliveryFee.toLocaleString('en-IN')}</span>
              </div>
            )}

            <div className="flex justify-between text-xs text-slate-300">
              <span>GST Tax (18%)</span>
              <span className="font-mono font-semibold">₹{taxGst.toLocaleString('en-IN')}</span>
            </div>

            <div className="pt-3 border-t border-white/10 flex justify-between items-baseline">
              <div>
                <span className="text-sm font-bold text-white">Grand Total to Pay</span>
                <p className="text-[11px] text-slate-400">Includes all taxes & insurance</p>
              </div>
              <span className="text-2xl font-black text-cyan-400 font-display">
                ₹{grandTotal.toLocaleString('en-IN')}
              </span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 flex items-start gap-2.5 text-xs text-amber-200">
            <AlertCircle className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
            <span>
              <strong>Refundable Security Deposit:</strong> ₹{deposit.toLocaleString('en-IN')} will be authorized on card / UPI hold and released immediately upon return.
            </span>
          </div>
        </div>
      )}

      {/* STEP 4: PAYMENT SIMULATION */}
      {step === 4 && (
        <div className="space-y-4">
          <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
            Select Payment Method
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { id: 'upi', label: 'UPI / QR', desc: 'Google Pay, PhonePe, Paytm', icon: Zap },
              { id: 'card', label: 'Credit / Debit Card', desc: 'Visa, Mastercard, RuPay', icon: CreditCard },
              { id: 'netbanking', label: 'Net Banking', desc: 'HDFC, ICICI, SBI, Axis', icon: ShieldCheck }
            ].map(method => {
              const Icon = method.icon;
              return (
                <button
                  key={method.id}
                  type="button"
                  onClick={() => setPaymentMethod(method.id)}
                  className={`p-3.5 rounded-xl border text-left transition-all ${
                    paymentMethod === method.id
                      ? 'bg-cyan-500/15 border-cyan-500/50 shadow-glow-cyan'
                      : 'bg-dark-950/50 border-white/10 hover:border-white/20'
                  }`}
                >
                  <Icon className={`w-5 h-5 mb-2 ${paymentMethod === method.id ? 'text-cyan-400' : 'text-slate-400'}`} />
                  <span className="text-xs font-bold text-white block">{method.label}</span>
                  <span className="text-[10px] text-slate-400 block mt-0.5">{method.desc}</span>
                </button>
              );
            })}
          </div>

          <div className="p-4 rounded-xl bg-dark-950/80 border border-white/10 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400">Total Payable:</span>
              <span className="font-bold text-white text-base">₹{grandTotal.toLocaleString('en-IN')}</span>
            </div>
            <p className="text-[11px] text-emerald-400 flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5" /> 256-Bit Encrypted Instant Sandbox Checkout
            </p>
          </div>
        </div>
      )}

      {/* STEP 5: CONFIRMATION & TICKET */}
      {step === 5 && confirmedBooking && (
        <div className="space-y-6">
          <div className="text-center">
            <motion.div
              initial={{ scale: 0, rotate: -90 }}
              animate={{ scale: 1, rotate: 0 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18 }}
              className="w-14 h-14 rounded-full bg-emerald-500/15 border border-emerald-500/40 text-emerald-400 flex items-center justify-center mx-auto mb-5"
            >
              <CheckCircle2 className="w-7 h-7" />
            </motion.div>
            <span className="kicker text-cyan-400 block mb-2">Confirmed</span>
            <h3 className="display text-3xl sm:text-4xl text-white tracking-tight leading-none">
              YOUR DRIVE IS<br />
              <span className="gradient-text-accent">RESERVED.</span>
            </h3>
            <p className="text-xs text-slate-400 mt-3">
              Booking <span className="text-white font-mono">{confirmedBooking.id}</span> • Digital pass ready below
            </p>
          </div>

          <BookingTicketQR booking={confirmedBooking} />

          <div className="flex flex-col sm:flex-row gap-3 pt-1">
            <Button
              variant="primary"
              size="md"
              className="flex-1"
              onClick={() => {
                onClose();
                navigate('/guest/bookings');
              }}
            >
              View in My Bookings
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={resetModal}
            >
              Done
            </Button>
          </div>
        </div>
      )}

      {/* Footer Navigation Buttons */}
      {step < 5 && (
        <div className="mt-6 pt-4 border-t border-white/10 flex items-center justify-between gap-3">
          {step > 1 ? (
            <Button
              variant="secondary"
              size="sm"
              icon={ChevronLeft}
              onClick={handlePrevStep}
            >
              Back
            </Button>
          ) : (
            <Button
              variant="ghost"
              size="sm"
              onClick={onClose}
            >
              Cancel
            </Button>
          )}

          {step < 4 ? (
            <Button
              variant="primary"
              size="md"
              icon={ChevronRight}
              iconPosition="right"
              onClick={handleNextStep}
            >
              Continue
            </Button>
          ) : (
            <Button
              variant="primary"
              size="md"
              loading={isProcessing}
              onClick={handleConfirmPayment}
              className="bg-gradient-to-r from-emerald-500 to-cyan-500 text-dark-950 font-bold"
            >
              Pay ₹{grandTotal.toLocaleString('en-IN')} & Confirm
            </Button>
          )}
        </div>
      )}
    </Modal>
  );
}

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBookings } from '../../context/BookingContext';
import Tabs from '../../components/common/Tabs';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import BookingTicketQR from '../../components/booking/BookingTicketQR';
import { CalendarCheck, QrCode, XCircle, MessageSquare, MapPin, ShieldCheck, ArrowRight } from 'lucide-react';

const STATUS_BADGE = {
  CONFIRMED: 'emerald',
  ACTIVE: 'emerald',
  COMPLETED: 'slate',
  CANCELLED: 'rose',
};
const badgeVariant = (status) => STATUS_BADGE[status] || 'amber';

export default function MyBookings() {
  const { guestBookings, cancelBooking } = useBookings();
  const [activeTab, setActiveTab] = useState('all');
  const [selectedQRBooking, setSelectedQRBooking] = useState(null);
  const [cancelModalBooking, setCancelModalBooking] = useState(null);

  const tabs = [
    { id: 'all', label: 'All Trips', count: guestBookings.length },
    { id: 'CONFIRMED', label: 'Confirmed & Upcoming', count: guestBookings.filter(b => b.status === 'CONFIRMED' || b.status === 'ACTIVE').length },
    { id: 'COMPLETED', label: 'Past Completed', count: guestBookings.filter(b => b.status === 'COMPLETED').length },
    { id: 'CANCELLED', label: 'Cancelled', count: guestBookings.filter(b => b.status === 'CANCELLED').length },
  ];

  const filteredBookings = guestBookings.filter(b => {
    if (activeTab === 'all') return true;
    if (activeTab === 'CONFIRMED') return b.status === 'CONFIRMED' || b.status === 'ACTIVE';
    return b.status === activeTab;
  });

  const handleConfirmCancel = () => {
    if (cancelModalBooking) {
      cancelBooking(cancelModalBooking.id);
      setCancelModalBooking(null);
    }
  };

  return (
    <div className="space-y-10 max-w-5xl mx-auto">
      <SectionHeading
        kicker="Reservations"
        title="My Bookings"
        titleAccent="& Trips."
        description="Manage your past and upcoming vehicle reservations, digital boarding passes, and receipts."
        linkLabel="Book Another Car"
        linkTo="/explore"
      />

      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {filteredBookings.length === 0 ? (
        <div className="py-16 text-center rounded-3xl glass-panel p-8">
          <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center mx-auto mb-4 text-cyan-400">
            <CalendarCheck className="w-8 h-8" />
          </div>
          <h3 className="display text-xl text-white mb-1">No bookings in this category</h3>
          <p className="text-xs text-slate-400 mb-6">Explore our curated fleet and reserve your next adventure.</p>
          <Link to="/explore">
            <Button variant="outline" size="sm">
              Explore Fleet
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((b, i) => (
            <Reveal key={b.id} delay={(i % 6) * 0.05} y={18}>
              <div className="relative p-5 sm:p-6 rounded-2xl glass-card glass-card-hover flex flex-col md:flex-row md:items-center gap-6 overflow-hidden group">
                <span
                  className="display absolute -top-5 right-4 text-6xl font-black text-white/[0.04] group-hover:text-cyan-500/10 transition-colors duration-500 select-none"
                  aria-hidden="true"
                >
                  {String(i + 1).padStart(2, '0')}
                </span>

                <img
                  src={b.carImage}
                  alt={b.carName}
                  className="w-full md:w-48 lg:w-52 h-32 md:h-28 rounded-xl object-cover border border-white/10 shrink-0"
                />

                <div className="flex-1 min-w-0 space-y-1.5">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="kicker text-cyan-400">{b.id}</span>
                    <Badge variant={badgeVariant(b.status)} size="sm">{b.status}</Badge>
                  </div>
                  <h3 className="display text-lg sm:text-xl text-white tracking-tight">{b.carName}</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3 border-t border-white/[0.06]">
                    <div>
                      <span className="kicker text-slate-500 block">Pickup Location</span>
                      <span className="text-xs text-slate-300 inline-flex items-center gap-1 mt-1">
                        <MapPin className="w-3 h-3 text-cyan-400 shrink-0" />
                        {b.pickupLocation}
                      </span>
                    </div>
                    <div>
                      <span className="kicker text-slate-500 block">Trip Window</span>
                      <span className="text-xs text-slate-300 mt-1 block">
                        {b.startDate} ({b.startTime || '10:00 AM'}) &rarr; {b.endDate} ({b.endTime || '07:00 PM'})
                      </span>
                    </div>
                    <div>
                      <span className="kicker text-slate-500 block">Duration</span>
                      <span className="text-xs text-slate-300 mt-1 block">{b.days} Days</span>
                    </div>
                  </div>
                </div>

                <div className="flex flex-row md:flex-col items-center md:items-end justify-between md:justify-center gap-4 w-full md:w-auto border-t md:border-t-0 md:border-l border-white/[0.06] pt-4 md:pt-0 md:pl-6 shrink-0">
                  <div className="text-left md:text-right">
                    <span className="kicker text-slate-500 block">Total Paid</span>
                    <span className="display text-xl text-white tracking-tight">
                      ₹{b.totalAmount?.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2 justify-center">
                    {(b.status === 'CONFIRMED' || b.status === 'ACTIVE') && (
                      <>
                        <Button
                          variant="primary"
                          size="sm"
                          icon={QrCode}
                          onClick={() => setSelectedQRBooking(b)}
                        >
                          Boarding Pass QR
                        </Button>

                        <Button
                          variant="ghost"
                          size="sm"
                          className="text-rose-400 hover:text-rose-300 hover:bg-rose-500/10"
                          onClick={() => setCancelModalBooking(b)}
                        >
                          Cancel
                        </Button>
                      </>
                    )}

                    <Link to={`/guest/booking/${b.id}`}>
                      <Button variant="secondary" size="sm">
                        Details
                      </Button>
                    </Link>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      )}

      <Modal
        isOpen={!!selectedQRBooking}
        onClose={() => setSelectedQRBooking(null)}
        title="Digital Boarding Pass"
        subtitle="Present this QR code to host upon vehicle handover"
      >
        {selectedQRBooking && (
          <div className="space-y-4">
            <BookingTicketQR booking={selectedQRBooking} />
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => setSelectedQRBooking(null)}
            >
              Done
            </Button>
          </div>
        )}
      </Modal>

      <Modal
        isOpen={!!cancelModalBooking}
        onClose={() => setCancelModalBooking(null)}
        title="Cancel Reservation?"
        subtitle={`Booking #${cancelModalBooking?.id}`}
      >
        <div className="space-y-4">
          <p className="text-xs text-slate-300 leading-relaxed">
            Are you sure you want to cancel your reservation for <strong>{cancelModalBooking?.carName}</strong>?
            Since cancellation is more than 24 hours prior to trip start, you will receive a <strong>100% full refund of ₹{cancelModalBooking?.totalAmount?.toLocaleString('en-IN')}</strong> to your original payment method.
          </p>

          <div className="flex gap-3 pt-2">
            <Button
              variant="danger"
              size="md"
              className="flex-1"
              onClick={handleConfirmCancel}
            >
              Confirm Cancellation
            </Button>
            <Button
              variant="secondary"
              size="md"
              onClick={() => setCancelModalBooking(null)}
            >
              Keep Booking
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}
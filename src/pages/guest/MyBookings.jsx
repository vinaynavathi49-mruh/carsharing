import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBookings } from '../../context/BookingContext';
import Tabs from '../../components/common/Tabs';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import Modal from '../../components/common/Modal';
import BookingTicketQR from '../../components/booking/BookingTicketQR';
import { CalendarCheck, QrCode, XCircle, MessageSquare, MapPin, ShieldCheck, Car, ArrowRight } from 'lucide-react';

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
    <div className="space-y-8 max-w-5xl mx-auto">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <Badge variant="cyan" size="sm" className="mb-1.5">RESERVATIONS</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            My Bookings & Trips
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Manage your past and upcoming vehicle reservations, digital boarding passes, and receipts.
          </p>
        </div>

        <Link to="/explore">
          <Button variant="primary" size="md" icon={Car}>
            Book Another Car
          </Button>
        </Link>
      </div>

      {/* Tabs */}
      <Tabs
        tabs={tabs}
        activeTab={activeTab}
        onChange={setActiveTab}
      />

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className="py-16 text-center rounded-3xl bg-dark-900/40 border border-white/10 p-8">
          <CalendarCheck className="w-12 h-12 text-slate-500 mx-auto mb-3" />
          <h3 className="text-base font-bold text-white mb-1">No bookings in this category</h3>
          <p className="text-xs text-slate-400 mb-6">Explore our curated fleet and reserve your next adventure.</p>
          <Link to="/explore">
            <Button variant="outline" size="sm">
              Explore Fleet
            </Button>
          </Link>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredBookings.map((b) => (
            <div
              key={b.id}
              className="p-5 sm:p-6 rounded-2xl bg-dark-900/80 border border-white/10 hover:border-cyan-500/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
            >
              {/* Left Details */}
              <div className="flex items-start gap-4">
                <img
                  src={b.carImage}
                  alt={b.carName}
                  className="w-24 h-18 rounded-xl object-cover border border-white/10 shrink-0"
                />
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-mono text-cyan-400 font-bold uppercase">#{b.id}</span>
                    <Badge
                      variant={b.status === 'CONFIRMED' ? 'cyan' : b.status === 'COMPLETED' ? 'emerald' : 'rose'}
                      size="sm"
                    >
                      {b.status}
                    </Badge>
                  </div>
                  <h3 className="text-base font-extrabold text-white">{b.carName}</h3>
                  <p className="text-xs text-slate-300 flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-cyan-400" />
                    {b.pickupLocation}
                  </p>
                  <p className="text-xs text-slate-400">
                    {b.startDate} ({b.startTime || '10:00 AM'}) &rarr; {b.endDate} ({b.endTime || '07:00 PM'}) • {b.days} Days
                  </p>
                </div>
              </div>

              {/* Right Fare & Action Buttons */}
              <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between w-full md:w-auto gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-white/5">
                <div className="text-left md:text-right">
                  <span className="text-[10px] text-slate-400 block uppercase">Total Paid</span>
                  <span className="text-xl font-black text-white font-display">₹{b.totalAmount?.toLocaleString('en-IN')}</span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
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
          ))}
        </div>
      )}

      {/* QR Boarding Pass Modal */}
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

      {/* Cancellation Confirmation Modal */}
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

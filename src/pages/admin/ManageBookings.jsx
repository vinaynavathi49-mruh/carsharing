import React, { useState } from 'react';
import { useBookings } from '../../context/BookingContext';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import { CalendarCheck, Search, QrCode } from 'lucide-react';
import Modal from '../../components/common/Modal';
import BookingTicketQR from '../../components/booking/BookingTicketQR';

export default function ManageBookings() {
  const { bookings, updateBookingStatus } = useBookings();
  const [search, setSearch] = useState('');
  const [selectedTicket, setSelectedTicket] = useState(null);

  const filtered = bookings.filter(b => {
    if (search) {
      const q = search.toLowerCase();
      return b.id.toLowerCase().includes(q) || b.carName.toLowerCase().includes(q) || b.guestName.toLowerCase().includes(q);
    }
    return true;
  });

  return (
    <div className="space-y-8 sm:space-y-10 max-w-6xl mx-auto">
      {/* Page Header */}
      <SectionHeading
        kicker="Transactions & Trips"
        title="Manage Platform Bookings"
        description="Audit reservations, issue full/partial refunds, and inspect generated digital QR passes."
      />

      {/* Search Bar */}
      <div className="relative">
        <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search by booking ID, car, guest name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-dark-900/70 border border-white/[0.07] rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/40 focus:bg-dark-900 transition-colors"
        />
      </div>

      {/* Bookings Table */}
      <Reveal y={18} duration={0.8}>
        <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="display text-lg text-white tracking-tight flex items-center gap-2.5">
              <CalendarCheck className="w-5 h-5 text-cyan-400" />
              Reservation Ledger
            </h3>
            <Badge variant="cyan" size="sm" dot>{filtered.length} TRIPS</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  <th className="pb-3 pr-4 whitespace-nowrap">Booking ID</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Vehicle</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Guest</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Host</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Duration</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Total Fare</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Status</th>
                  <th className="pb-3 text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 pr-4 font-mono font-bold text-cyan-400 whitespace-nowrap">#{b.id}</td>
                    <td className="py-3.5 pr-4 font-bold text-white">{b.carName}</td>
                    <td className="py-3.5 pr-4 text-slate-300">{b.guestName}</td>
                    <td className="py-3.5 pr-4 text-slate-300">{b.hostName}</td>
                    <td className="py-3.5 pr-4 text-slate-400 whitespace-nowrap">{b.days} Days</td>
                    <td className="py-3.5 pr-4 font-mono font-bold text-emerald-400 whitespace-nowrap">₹{b.totalAmount?.toLocaleString('en-IN')}</td>
                    <td className="py-3.5 pr-4">
                      <Badge variant={b.status === 'CONFIRMED' ? 'cyan' : b.status === 'COMPLETED' ? 'emerald' : 'rose'} size="sm">
                        {b.status}
                      </Badge>
                    </td>
                    <td className="py-3.5 text-right space-x-2">
                      <Button
                        variant="ghost"
                        size="sm"
                        icon={QrCode}
                        onClick={() => setSelectedTicket(b)}
                      >
                        QR Pass
                      </Button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </Reveal>

      <Modal
        isOpen={!!selectedTicket}
        onClose={() => setSelectedTicket(null)}
        title="Admin Boarding Pass Inspection"
      >
        {selectedTicket && (
          <div className="space-y-4">
            <BookingTicketQR booking={selectedTicket} />
            <Button
              variant="primary"
              size="md"
              className="w-full"
              onClick={() => setSelectedTicket(null)}
            >
              Done
            </Button>
          </div>
        )}
      </Modal>
    </div>
  );
}
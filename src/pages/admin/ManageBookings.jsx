import React, { useState } from 'react';
import { useBookings } from '../../context/BookingContext';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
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
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="rose" size="sm" className="mb-1.5">TRANSACTIONS & TRIPS</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Manage Platform Bookings
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Audit reservations, issue full/partial refunds, and inspect generated digital QR passes.
          </p>
        </div>
      </div>

      <div className="relative">
        <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
        <input
          type="text"
          placeholder="Search by booking ID, car, guest name..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          className="w-full bg-dark-900 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
        />
      </div>

      <div className="p-6 rounded-3xl bg-dark-900 border border-white/10 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-mono uppercase tracking-wider">
                <th className="pb-3">Booking ID</th>
                <th className="pb-3">Vehicle</th>
                <th className="pb-3">Guest</th>
                <th className="pb-3">Host</th>
                <th className="pb-3">Duration</th>
                <th className="pb-3">Total Fare</th>
                <th className="pb-3">Status</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((b) => (
                <tr key={b.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5 font-mono font-bold text-cyan-400">#{b.id}</td>
                  <td className="py-3.5 font-bold text-white">{b.carName}</td>
                  <td className="py-3.5 text-slate-300">{b.guestName}</td>
                  <td className="py-3.5 text-slate-300">{b.hostName}</td>
                  <td className="py-3.5 text-slate-400">{b.days} Days</td>
                  <td className="py-3.5 font-mono font-bold text-emerald-400">₹{b.totalAmount?.toLocaleString('en-IN')}</td>
                  <td className="py-3.5">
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

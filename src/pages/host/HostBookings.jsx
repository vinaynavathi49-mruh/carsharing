import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBookings } from '../../context/BookingContext';
import Tabs from '../../components/common/Tabs';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { CalendarCheck, CheckCircle2, MessageSquare, MapPin, QrCode } from 'lucide-react';

export default function HostBookings() {
  const { hostBookings, updateBookingStatus } = useBookings();
  const [activeTab, setActiveTab] = useState('all');

  const tabs = [
    { id: 'all', label: 'All Fleet Bookings', count: hostBookings.length },
    { id: 'CONFIRMED', label: 'Upcoming Handover', count: hostBookings.filter(b => b.status === 'CONFIRMED').length },
    { id: 'ACTIVE', label: 'Active on Road', count: hostBookings.filter(b => b.status === 'ACTIVE').length },
    { id: 'COMPLETED', label: 'Completed', count: hostBookings.filter(b => b.status === 'COMPLETED').length },
  ];

  const filtered = hostBookings.filter(b => {
    if (activeTab === 'all') return true;
    return b.status === activeTab;
  });

  return (
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="superhost" size="sm" className="mb-1.5">RESERVATION PIPELINE</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Host Bookings Management
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Verify guest onboarding codes, manage vehicle check-ins, and inspect returned vehicles.
          </p>
        </div>
      </div>

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} />

      <div className="space-y-4">
        {filtered.map(b => (
          <div
            key={b.id}
            className="p-5 sm:p-6 rounded-2xl bg-dark-900 border border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <img
                src={b.carImage}
                alt={b.carName}
                className="w-20 h-16 rounded-xl object-cover border border-white/10 shrink-0"
              />
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-mono text-cyan-400 font-bold">#{b.id}</span>
                  <Badge variant={b.status === 'CONFIRMED' ? 'cyan' : b.status === 'ACTIVE' ? 'amber' : 'emerald'} size="sm">
                    {b.status}
                  </Badge>
                </div>
                <h3 className="text-base font-bold text-white">{b.carName}</h3>
                <p className="text-xs text-slate-300">
                  Guest: <strong className="text-white">{b.guestName}</strong> ({b.days} Days • {b.startDate} to {b.endDate})
                </p>
                <p className="text-[11px] text-slate-400 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-cyan-400" />
                  {b.pickupLocation}
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between w-full md:w-auto gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-white/5">
              <div className="text-left md:text-right">
                <span className="text-[10px] text-slate-400 uppercase block">Host Payout (85%)</span>
                <span className="text-xl font-black text-emerald-400 font-display">
                  ₹{Math.round((b.totalAmount || 50000) * 0.85).toLocaleString('en-IN')}
                </span>
              </div>

              <div className="flex items-center gap-2">
                {b.status === 'CONFIRMED' && (
                  <Button
                    variant="primary"
                    size="sm"
                    onClick={() => updateBookingStatus(b.id, 'ACTIVE')}
                  >
                    Verify & Handover
                  </Button>
                )}

                {b.status === 'ACTIVE' && (
                  <Button
                    variant="success"
                    size="sm"
                    onClick={() => updateBookingStatus(b.id, 'COMPLETED')}
                  >
                    Mark Trip Returned
                  </Button>
                )}

                <Link to="/host/messages">
                  <Button variant="secondary" size="sm" icon={MessageSquare}>
                    Chat
                  </Button>
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

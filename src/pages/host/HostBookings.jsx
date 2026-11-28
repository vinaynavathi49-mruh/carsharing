import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useBookings } from '../../context/BookingContext';
import Tabs from '../../components/common/Tabs';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import { CalendarCheck, MessageSquare, MapPin } from 'lucide-react';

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
    <div className="space-y-10 max-w-5xl mx-auto pb-16">
      <SectionHeading
        kicker="Reservation Pipeline"
        title="Host Bookings Management"
        description="Verify guest onboarding codes, manage vehicle check-ins, and inspect returned vehicles."
      />

      <Tabs tabs={tabs} activeTab={activeTab} onChange={setActiveTab} className="sm:mt-0" />

      {filtered.length === 0 ? (
        <Reveal>
          <div className="py-20 text-center rounded-3xl glass-panel p-8">
            <div className="w-14 h-14 rounded-2xl bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center mx-auto mb-5">
              <CalendarCheck className="w-6 h-6 text-cyan-400" />
            </div>
            <h3 className="display text-xl text-white mb-2">No bookings in this view</h3>
            <p className="text-xs text-slate-400">New guest reservations will appear here for handover and inspection.</p>
          </div>
        </Reveal>
      ) : (
        <div className="space-y-4">
          {filtered.map((b, i) => (
            <Reveal key={b.id} delay={i * 0.04}>
              <div className="p-5 sm:p-6 rounded-2xl glass-card glass-card-hover flex flex-col md:flex-row items-start md:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div className="w-20 h-16 rounded-xl overflow-hidden border border-white/10 bg-dark-950 shrink-0 car-zoom">
                    <img
                      src={b.carImage}
                      alt={b.carName}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <div className="flex items-center gap-2">
                      <span className="kicker text-cyan-400">#{b.id}</span>
                      <Badge variant={b.status === 'CONFIRMED' ? 'cyan' : b.status === 'ACTIVE' ? 'amber' : 'emerald'} size="sm">
                        {b.status}
                      </Badge>
                    </div>
                    <h3 className="display text-base text-white">{b.carName}</h3>
                    <p className="text-xs text-slate-300">
                      Guest: <strong className="text-white">{b.guestName}</strong> ({b.days} Days • {b.startDate} to {b.endDate})
                    </p>
                    <p className="text-[11px] text-slate-400 flex items-center gap-1.5">
                      <MapPin className="w-3 h-3 text-cyan-400" />
                      {b.pickupLocation}
                    </p>
                  </div>
                </div>

                <div className="flex flex-col sm:flex-row md:flex-col items-start sm:items-center md:items-end justify-between w-full md:w-auto gap-3 pt-3 md:pt-0 border-t md:border-t-0 border-white/[0.07]">
                  <div className="text-left md:text-right">
                    <span className="kicker text-slate-500 block">Host Payout (85%)</span>
                    <span className="display text-xl text-emerald-400">
                      ₹{Math.round((b.totalAmount || 50000) * 0.85).toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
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
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}
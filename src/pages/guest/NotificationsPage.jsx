import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Kicker } from '../../components/common/SectionHeading';
import { MOCK_NOTIFICATIONS } from '../../data/mockReviews';
import { useAuth } from '../../context/AuthContext';
import { isSupabaseConfigured } from '../../lib/supabase';
import { useNotifications } from '../../hooks/useMessages';
import { Bell, Sparkles, CalendarCheck, Info, ArrowRight, Eye } from 'lucide-react';

export default function NotificationsPage() {
  const { currentUser } = useAuth();
  const { notifications: liveNotifications, markAllAsRead, loading } = useNotifications(
    isSupabaseConfigured ? currentUser?.id : null
  );
  const navigate = useNavigate();

  const items = isSupabaseConfigured
    ? (liveNotifications || []).map((n) => ({
        id: n.id,
        type: ['booking', 'payment'].includes(n.type) ? 'booking' : 'info',
        title: n.title,
        message: n.message,
        time: new Date(n.createdAt).toLocaleString('en-IN', {
          day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit'
        }),
        link: n.relatedBookingId ? `/guest/booking/${n.relatedBookingId}` : '#'
      }))
    : MOCK_NOTIFICATIONS;

  const handleMarkAll = () => {
    if (isSupabaseConfigured) markAllAsRead();
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8">
        <div className="max-w-xl">
          <Kicker className="block mb-3">Alerts Feed</Kicker>
          <h1 className="display text-3xl sm:text-4xl text-white tracking-tight leading-[1.05]">
            Notifications <span className="gradient-text-accent">& Updates.</span>
          </h1>
          <p className="text-sm text-slate-400 mt-4 leading-relaxed">
            Real-time updates regarding your reservations, promo codes, and platform announcements.
          </p>
        </div>
        {isSupabaseConfigured && items.length > 0 && (
          <button
            type="button"
            onClick={handleMarkAll}
            className="group inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 hover:text-cyan-400 transition-colors tracking-wide uppercase border-b border-white/15 hover:border-cyan-400/50 pb-1 shrink-0"
          >
            <Eye className="w-3.5 h-3.5" /> Mark all read
          </button>
        )}
      </div>

      {isSupabaseConfigured && loading ? (
        <div className="text-center py-16 text-sm text-slate-400">Loading notifications...</div>
      ) : items.length === 0 ? (
        <div className="text-center py-16 rounded-3xl glass-panel p-8">
          <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/25 flex items-center justify-center mx-auto mb-4 text-cyan-400">
            <Bell className="w-8 h-8" />
          </div>
          <h3 className="display text-2xl text-white mb-2">No Notifications Yet</h3>
          <p className="text-xs text-slate-400 max-w-sm mx-auto">
            Updates about your bookings, messages, and platform news will appear here.
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {items.map((n) => (
            <div
              key={n.id}
              onClick={() => {
                if (n.link && n.link !== '#') navigate(n.link);
              }}
              className={`group relative p-5 rounded-2xl glass-card glass-card-hover cursor-pointer overflow-hidden transition-all duration-500 ${
                n.unread ? 'border-cyan-500/40' : 'border-white/[0.07]'
              } hover:border-cyan-500/40`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-start gap-3">
                  <div
                    className={`p-2.5 rounded-full border shrink-0 mt-0.5 ${
                      n.type === 'booking'
                        ? 'bg-cyan-500/10 text-cyan-400 border-cyan-500/25'
                        : 'bg-amber-500/10 text-amber-400 border-amber-500/25'
                    }`}
                  >
                    {n.type === 'booking' ? <CalendarCheck className="w-4 h-4" /> : <Sparkles className="w-4 h-4" />}
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white group-hover:text-cyan-300 transition-colors">
                      {n.title}
                    </h3>
                    <p className="text-xs text-slate-300 mt-1 leading-relaxed">
                      {n.message}
                    </p>
                    <span className="text-[10px] text-slate-500 font-mono mt-2 block">
                      {n.time}
                    </span>
                  </div>
                </div>

                <span className="text-xs text-cyan-400 font-bold group-hover:translate-x-1 transition-transform flex items-center gap-1 shrink-0">
                  View &rarr;
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
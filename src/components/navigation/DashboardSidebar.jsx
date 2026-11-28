import React from 'react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import {
  LayoutDashboard,
  Car,
  CalendarCheck,
  Heart,
  MessageSquare,
  User,
  Bell,
  PlusCircle,
  TrendingUp,
  Star,
  Users,
  BarChart3,
  LogOut,
  ArrowLeft
} from 'lucide-react';
import Badge from '../common/Badge';

export default function DashboardSidebar({ isMobile: _isMobile = false, onClose }) {
  const { currentUser, userRole, logout } = useAuth();
  const navigate = useNavigate();

  const guestNav = [
    { name: 'Overview', path: '/guest', icon: LayoutDashboard, exact: true },
    { name: 'My Bookings', path: '/guest/bookings', icon: CalendarCheck },
    { name: 'Saved Wishlist', path: '/guest/saved', icon: Heart },
    { name: 'Messages', path: '/guest/messages', icon: MessageSquare },
    { name: 'Notifications', path: '/guest/notifications', icon: Bell },
    { name: 'My Profile', path: '/guest/profile', icon: User },
  ];

  const hostNav = [
    { name: 'Overview', path: '/host', icon: LayoutDashboard, exact: true },
    { name: 'My Fleet / Cars', path: '/host/my-cars', icon: Car },
    { name: 'List New Car', path: '/host/add-car', icon: PlusCircle, highlight: true },
    { name: 'Host Bookings', path: '/host/bookings', icon: CalendarCheck },
    { name: 'Earnings & Payouts', path: '/host/earnings', icon: TrendingUp },
    { name: 'Host Reviews', path: '/host/reviews', icon: Star },
    { name: 'Host Messages', path: '/host/messages', icon: MessageSquare },
    { name: 'Host Profile', path: '/host/profile', icon: User },
  ];

  const adminNav = [
    { name: 'Overview', path: '/admin', icon: LayoutDashboard, exact: true },
    { name: 'Manage Users', path: '/admin/users', icon: Users },
    { name: 'Manage Cars', path: '/admin/cars', icon: Car },
    { name: 'Manage Bookings', path: '/admin/bookings', icon: CalendarCheck },
    { name: 'Platform Reports', path: '/admin/reports', icon: BarChart3 },
  ];

  const currentNav = userRole === 'admin' ? adminNav : userRole === 'host' ? hostNav : guestNav;

  return (
    <aside className="w-64 bg-white/70 dark:bg-dark-900/70 border-r border-neutral-200/80 dark:border-white/[0.07] backdrop-blur-xl flex flex-col h-full shrink-0">
      {/* Header Profile */}
      <div className="p-5 border-b border-neutral-200/80 dark:border-white/[0.07]">
        <div className="flex items-center gap-3">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name}
            className="w-10 h-10 rounded-full object-cover border border-cyan-500/30"
          />
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-neutral-900 dark:text-white truncate">{currentUser?.name}</h4>
            <div className="mt-1">
              <Badge variant={userRole === 'admin' ? 'rose' : userRole === 'host' ? 'superhost' : 'cyan'} size="sm">
                {userRole.toUpperCase()}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        <div className="kicker text-neutral-400 dark:text-slate-500 px-3 mb-3">
          {userRole} Portal
        </div>

        {currentNav.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.path}
              to={item.path}
              end={item.exact}
              onClick={onClose}
              className={({ isActive }) =>
                `group flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all duration-300 relative ${
                  isActive
                    ? 'text-cyan-600 dark:text-cyan-300 bg-cyan-500/[0.08] border border-cyan-500/25'
                    : item.highlight
                    ? 'text-emerald-600 dark:text-emerald-400 bg-emerald-500/[0.06] border border-emerald-500/20 hover:bg-emerald-500/15'
                    : 'text-neutral-500 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.04] border border-transparent'
                }`
              }
            >
              {({ isActive }) => isActive && (
                <span className="absolute left-0 top-1/2 -translate-y-1/2 w-[3px] h-5 rounded-r-full bg-cyan-400" />
              )}
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Footer */}
      <div className="p-4 border-t border-neutral-200/80 dark:border-white/[0.07] space-y-2">
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-neutral-500 dark:text-slate-500 hover:text-neutral-900 dark:hover:text-white hover:bg-black/[0.04] dark:hover:bg-white/[0.04] rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Main Site</span>
        </button>

        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}
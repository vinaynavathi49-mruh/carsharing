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
  ShieldCheck,
  LogOut,
  ArrowLeft
} from 'lucide-react';
import Badge from '../common/Badge';

export default function DashboardSidebar({ isMobile = false, onClose }) {
  const { currentUser, userRole, logout, switchRole } = useAuth();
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
    <aside className="w-64 bg-dark-900 border-r border-white/10 flex flex-col h-full shrink-0">
      {/* Header Profile Info */}
      <div className="p-5 border-b border-white/10">
        <div className="flex items-center gap-3">
          <img
            src={currentUser?.avatar}
            alt={currentUser?.name}
            className="w-10 h-10 rounded-xl object-cover border border-cyan-500/40"
          />
          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-white truncate">{currentUser?.name}</h4>
            <div className="mt-0.5">
              <Badge variant={userRole === 'admin' ? 'rose' : userRole === 'host' ? 'superhost' : 'cyan'} size="sm">
                {userRole.toUpperCase()}
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Navigation Links */}
      <div className="flex-1 overflow-y-auto p-4 space-y-1">
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-widest px-3 mb-2">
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
                `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-xs font-semibold transition-all ${
                  isActive
                    ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-glow-cyan'
                    : item.highlight
                    ? 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 hover:bg-emerald-500/20'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`
              }
            >
              <Icon className="w-4 h-4 shrink-0" />
              <span className="truncate">{item.name}</span>
            </NavLink>
          );
        })}
      </div>

      {/* Footer Exit / Back to Home */}
      <div className="p-4 border-t border-white/10 space-y-2">
        <button
          onClick={() => navigate('/')}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-400 hover:text-white hover:bg-white/5 rounded-xl transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Main Site</span>
        </button>

        <button
          onClick={() => {
            logout();
            navigate('/');
          }}
          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 rounded-xl transition-colors"
        >
          <LogOut className="w-4 h-4" />
          <span>Sign Out</span>
        </button>
      </div>
    </aside>
  );
}

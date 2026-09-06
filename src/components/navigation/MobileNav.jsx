import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Compass, Heart, CalendarCheck, User } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import { useCars } from '../../context/CarContext';

export default function MobileNav() {
  const { userRole } = useAuth();
  const { favorites } = useCars();

  const getProfilePath = () => {
    if (userRole === 'admin') return '/admin';
    if (userRole === 'host') return '/host';
    return '/guest';
  };

  const navItems = [
    { label: 'Home', path: '/', icon: Home, exact: true },
    { label: 'Explore', path: '/explore', icon: Compass },
    { label: 'Saved', path: '/guest/saved', icon: Heart, badge: favorites.length },
    { label: 'Bookings', path: '/guest/bookings', icon: CalendarCheck },
    { label: 'Dashboard', path: getProfilePath(), icon: User },
  ];

  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-dark-950/90 border-t border-white/10 backdrop-blur-2xl px-2 py-2">
      <div className="flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.exact}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 py-1 px-3 rounded-xl transition-all relative ${
                  isActive
                    ? 'text-cyan-400 font-bold'
                    : 'text-slate-400 hover:text-slate-200'
                }`
              }
            >
              <div className="relative">
                <Icon className="w-5 h-5" />
                {item.badge > 0 && (
                  <span className="absolute -top-1 -right-2 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
              <span className="text-[10px] tracking-tight">{item.label}</span>
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}

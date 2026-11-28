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
    <div className="lg:hidden fixed bottom-3 inset-x-3 z-40 pointer-events-none">
      <div className="pointer-events-auto rounded-2xl glass-panel shadow-card px-2 py-2 flex items-center justify-around">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <NavLink
              key={item.label}
              to={item.path}
              end={item.exact}
              className={({ isActive }) =>
                `relative flex flex-col items-center gap-1 py-1.5 px-3 rounded-xl transition-all duration-300 ${
                  isActive
                    ? 'text-cyan-400'
                    : 'text-neutral-500 dark:text-slate-500 hover:text-neutral-900 dark:hover:text-slate-200'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <Icon className={`w-5 h-5 transition-transform duration-300 ${isActive ? 'scale-110' : ''}`} />
                  <span className="text-[9px] font-bold uppercase tracking-wider">{item.label}</span>
                  {isActive && (
                    <span className="absolute -top-0.5 w-4 h-[2px] rounded-full bg-cyan-400" />
                  )}
                  {item.badge > 0 && (
                    <span className="absolute top-0 -right-1 w-3.5 h-3.5 rounded-full bg-rose-500 text-white text-[9px] font-bold flex items-center justify-center">
                      {item.badge}
                    </span>
                  )}
                </>
              )}
            </NavLink>
          );
        })}
      </div>
    </div>
  );
}
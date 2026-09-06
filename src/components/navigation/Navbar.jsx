import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useTheme } from '../../context/ThemeContext';
import { useCars } from '../../context/CarContext';
import {
  Car,
  Search,
  Bell,
  Sun,
  Moon,
  Heart,
  User,
  Shield,
  LogOut,
  Menu,
  X,
  ChevronDown,
  LayoutDashboard,
  PlusCircle,
  MessageSquare,
  Sparkles
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../common/Button';
import Badge from '../common/Badge';
import { MOCK_NOTIFICATIONS } from '../../data/mockReviews';

export default function Navbar({ onOpenSearch }) {
  const { currentUser, isAuthenticated, userRole, logout, switchRole } = useAuth();
  const { theme, toggleTheme, isDark } = useTheme();
  const { favorites } = useCars();
  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close dropdowns on route change
  useEffect(() => {
    setProfileDropdownOpen(false);
    setNotifDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  const navLinks = [
    { name: 'Explore Cars', href: '/explore' },
    { name: 'How It Works', href: '/how-it-works' },
    { name: 'Become a Host', href: '/become-host' },
    { name: 'About', href: '/about' },
    { name: 'Contact', href: '/contact' }
  ];

  const getDashboardPath = () => {
    if (userRole === 'admin') return '/admin';
    if (userRole === 'host') return '/host';
    return '/guest';
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isScrolled
          ? 'bg-dark-950/85 backdrop-blur-xl border-b border-white/10 shadow-lg py-3'
          : 'bg-transparent py-5'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Brand Logo */}
        <Link to="/" className="flex items-center gap-2.5 group">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-glow-cyan group-hover:scale-105 transition-transform flex items-center justify-center">
            <div className="w-full h-full bg-dark-950 rounded-[10px] flex items-center justify-center">
              <Car className="w-5 h-5 text-cyan-400 group-hover:rotate-6 transition-transform" />
            </div>
          </div>
          <div className="flex flex-col">
            <span className="text-xl font-black tracking-tight text-white font-display">
              DRIVE<span className="text-cyan-400">SHARE</span>
            </span>
            <span className="text-[9px] font-mono tracking-widest text-slate-400 uppercase -mt-1">
              Mobility P2P
            </span>
          </div>
        </Link>

        {/* Desktop Navigation Links */}
        <nav className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-dark-900/60 border border-white/10 backdrop-blur-md px-4">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.href;
            return (
              <Link
                key={link.name}
                to={link.href}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                  isActive
                    ? 'text-white bg-white/10 font-semibold'
                    : 'text-slate-300 hover:text-white hover:bg-white/5'
                }`}
              >
                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Right Navigation Actions */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Search Trigger */}
          <button
            onClick={() => {
              if (onOpenSearch) onOpenSearch();
              else navigate('/explore');
            }}
            className="p-2 rounded-xl bg-dark-900/80 border border-white/10 text-slate-300 hover:text-white hover:border-cyan-500/40 transition-colors"
            title="Search Cars"
            aria-label="Search"
          >
            <Search className="w-4 h-4" />
          </button>

          {/* Wishlist quick link */}
          <Link
            to="/guest/saved"
            className="p-2 rounded-xl bg-dark-900/80 border border-white/10 text-slate-300 hover:text-rose-400 hover:border-rose-500/40 transition-colors relative"
            title="Saved Cars"
            aria-label="Wishlist"
          >
            <Heart className="w-4 h-4" />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[10px] font-bold flex items-center justify-center">
                {favorites.length}
              </span>
            )}
          </Link>

          {/* Theme Switcher */}
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-dark-900/80 border border-white/10 text-slate-300 hover:text-amber-400 hover:border-amber-500/40 transition-colors"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
            aria-label="Toggle Theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          {/* Notifications Dropdown */}
          <div className="relative">
            <button
              onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
              className="p-2 rounded-xl bg-dark-900/80 border border-white/10 text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40 transition-colors relative"
              title="Notifications"
              aria-label="Notifications"
            >
              <Bell className="w-4 h-4" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400 animate-ping" />
              <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400" />
            </button>

            {/* Notification Popover */}
            <AnimatePresence>
              {notifDropdownOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 10, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  className="absolute right-0 mt-2 w-80 rounded-2xl bg-dark-900 border border-white/15 shadow-2xl p-4 z-50"
                >
                  <div className="flex items-center justify-between pb-3 border-b border-white/10">
                    <span className="text-xs font-bold text-white uppercase tracking-wider">
                      Notifications
                    </span>
                    <span className="text-[10px] font-semibold text-cyan-400">
                      2 Unread
                    </span>
                  </div>
                  <div className="divide-y divide-white/5 max-h-64 overflow-y-auto mt-2">
                    {MOCK_NOTIFICATIONS.map(n => (
                      <Link
                        key={n.id}
                        to={n.link}
                        onClick={() => setNotifDropdownOpen(false)}
                        className="block py-2.5 px-2 rounded-lg hover:bg-white/5 transition-colors"
                      >
                        <h5 className="text-xs font-semibold text-white">{n.title}</h5>
                        <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-2">{n.message}</p>
                        <span className="text-[9px] text-cyan-400/80 mt-1 block">{n.time}</span>
                      </Link>
                    ))}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* User Account / Profile Dropdown */}
          {isAuthenticated ? (
            <div className="relative">
              <button
                onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                className="flex items-center gap-2 p-1.5 sm:px-3 sm:py-1.5 rounded-xl bg-dark-900/90 border border-white/15 hover:border-cyan-500/50 transition-all text-left"
              >
                <img
                  src={currentUser?.avatar}
                  alt={currentUser?.name}
                  className="w-7 h-7 rounded-lg object-cover border border-cyan-500/40"
                />
                <div className="hidden sm:block text-left">
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    <span className="max-w-[90px] truncate">{currentUser?.name}</span>
                    <Badge variant={userRole === 'admin' ? 'rose' : userRole === 'host' ? 'superhost' : 'cyan'} size="sm">
                      {userRole}
                    </Badge>
                  </div>
                </div>
                <ChevronDown className="w-3.5 h-3.5 text-slate-400 hidden sm:block" />
              </button>

              {/* Profile Popover */}
              <AnimatePresence>
                {profileDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 10, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    className="absolute right-0 mt-2 w-56 rounded-2xl bg-dark-900 border border-white/15 shadow-2xl p-2 z-50"
                  >
                    <div className="p-3 border-b border-white/10">
                      <p className="text-xs font-bold text-white truncate">{currentUser?.name}</p>
                      <p className="text-[11px] text-slate-400 truncate">{currentUser?.email}</p>
                      <div className="mt-2">
                        <Badge variant="cyan" size="sm" dot>
                          {userRole.toUpperCase()} ACCOUNT
                        </Badge>
                      </div>
                    </div>

                    <div className="py-1">
                      <Link
                        to={getDashboardPath()}
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                      >
                        <LayoutDashboard className="w-4 h-4 text-cyan-400" />
                        <span>Go to Dashboard</span>
                      </Link>

                      {userRole === 'host' && (
                        <Link
                          to="/host/add-car"
                          className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                        >
                          <PlusCircle className="w-4 h-4 text-emerald-400" />
                          <span>List New Car</span>
                        </Link>
                      )}

                      <Link
                        to="/guest/bookings"
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                      >
                        <Car className="w-4 h-4 text-indigo-400" />
                        <span>My Bookings</span>
                      </Link>

                      <Link
                        to="/guest/messages"
                        className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-slate-200 hover:text-white hover:bg-white/5 rounded-lg transition-colors"
                      >
                        <MessageSquare className="w-4 h-4 text-amber-400" />
                        <span>Messages</span>
                      </Link>
                    </div>

                    <div className="pt-1 border-t border-white/10">
                      <button
                        onClick={logout}
                        className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Sign Out</span>
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ) : (
            <div className="hidden sm:flex items-center gap-2">
              <Link to="/login">
                <Button variant="ghost" size="sm">
                  Log In
                </Button>
              </Link>
              <Link to="/register">
                <Button variant="primary" size="sm">
                  Sign Up
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-xl bg-dark-900/80 border border-white/10 text-slate-300 hover:text-white"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="lg:hidden bg-dark-950/95 border-b border-white/10 backdrop-blur-2xl px-6 py-6"
          >
            <nav className="flex flex-col gap-2">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.href}
                  className="px-4 py-2.5 rounded-xl text-sm font-semibold text-slate-200 hover:bg-white/10 hover:text-cyan-400 transition-colors"
                >
                  {link.name}
                </Link>
              ))}

              <div className="pt-4 mt-2 border-t border-white/10 flex flex-col gap-2">
                {isAuthenticated ? (
                  <Link to={getDashboardPath()}>
                    <Button variant="primary" size="md" className="w-full">
                      Open Dashboard
                    </Button>
                  </Link>
                ) : (
                  <div className="grid grid-cols-2 gap-2">
                    <Link to="/login">
                      <Button variant="secondary" size="md" className="w-full">
                        Log In
                      </Button>
                    </Link>
                    <Link to="/register">
                      <Button variant="primary" size="md" className="w-full">
                        Sign Up
                      </Button>
                    </Link>
                  </div>
                )}
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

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
  const { currentUser, isAuthenticated, userRole, logout } = useAuth();
  const { toggleTheme, isDark } = useTheme();
  const { favorites } = useCars();
  const navigate = useNavigate();
  const location = useLocation();

  const [isScrolled, setIsScrolled] = useState(() => typeof window !== 'undefined' && window.scrollY > 24);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [profileDropdownOpen, setProfileDropdownOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setProfileDropdownOpen(false);
    setNotifDropdownOpen(false);
    setMobileMenuOpen(false);
  }, [location.pathname]);

  // Lock body scroll when the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [mobileMenuOpen]);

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

  const brand = (
    <Link to="/" className="flex items-center gap-2.5 group shrink-0">
      <div className="w-9 h-9 rounded-xl bg-cyan-500 text-dark-950 flex items-center justify-center shadow-glow-cyan group-hover:rotate-3 transition-transform duration-500">
        <Car className="w-5 h-5" strokeWidth={2.4} />
      </div>
      <span className="display text-xl font-black tracking-tight text-white leading-none">
        DRIVE<span className="text-cyan-400">SHARE</span>
      </span>
    </Link>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
        isScrolled ? 'pt-2 sm:pt-3 px-2 sm:px-5' : 'pt-4 sm:pt-6'
      }`}
    >
      <div
        className={`relative mx-auto max-w-none rounded-none transition-all duration-500 ${
          isScrolled
            ? 'max-w-6xl rounded-2xl glass-panel shadow-glass'
            : 'bg-gradient-to-b from-dark-950/55 via-dark-950/20 to-transparent border border-transparent'
        } ${isScrolled ? 'px-4 sm:px-6' : 'px-4 sm:px-8 max-w-7xl'}`}
      >
        <div className="flex items-center justify-between gap-3 min-h-[56px]">
          {/* Brand */}
          {brand}

          {/* Desktop center nav */}
          <nav className="hidden lg:flex items-center gap-1">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.href;
              const linkColor = isScrolled
                ? 'text-neutral-600 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-white'
                : 'text-slate-200 hover:text-white';
              return (
                <Link
                  key={link.name}
                  to={link.href}
                  className={`relative px-4 py-2 text-[11px] font-bold uppercase tracking-[0.14em] transition-colors ${
                    isActive ? (isScrolled ? 'text-neutral-900 dark:text-white' : 'text-white') : linkColor
                  }`}
                >
                  {link.name}
                  {isActive && (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-3 -bottom-px h-px bg-cyan-400"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Search */}
            <button
              onClick={() => {
                if (onOpenSearch) onOpenSearch();
                else navigate('/explore');
              }}
              className={`p-2.5 rounded-full border transition-colors ${
                isScrolled
                  ? 'bg-white/[0.04] dark:bg-white/[0.04] border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40'
                  : 'bg-white/[0.04] border-white/10 text-slate-200 hover:text-white hover:border-cyan-500/40'
              }`}
              title="Search Cars"
              aria-label="Search"
            >
              <Search className="w-4 h-4" />
            </button>

            {/* Wishlist */}
            <Link
              to="/guest/saved"
              className={`relative p-2.5 rounded-full border transition-colors hidden sm:flex ${
                isScrolled
                  ? 'bg-white/[0.04] border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-slate-300 hover:text-rose-400 hover:border-rose-500/40'
                  : 'bg-white/[0.04] border-white/10 text-slate-200 hover:text-rose-400 hover:border-rose-500/40'
              }`}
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

            {/* Theme */}
            <button
              onClick={toggleTheme}
              className={`p-2.5 rounded-full border transition-colors hidden sm:flex ${
                isScrolled
                  ? 'bg-white/[0.04] border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400 hover:border-amber-500/40'
                  : 'bg-white/[0.04] border-white/10 text-slate-200 hover:text-amber-400 hover:border-amber-500/40'
              }`}
              title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
              aria-label="Toggle Theme"
            >
              <motion.span
                key={isDark ? 'sun' : 'moon'}
                initial={{ rotate: -90, scale: 0.6, opacity: 0 }}
                animate={{ rotate: 0, scale: 1, opacity: 1 }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="inline-flex"
              >
                {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
              </motion.span>
            </button>

            {/* Notifications */}
            <div className="relative hidden sm:block">
              <button
                onClick={() => setNotifDropdownOpen(!notifDropdownOpen)}
                className={`p-2.5 rounded-full border transition-colors relative ${
                  isScrolled
                    ? 'bg-white/[0.04] border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-slate-300 hover:text-cyan-400 hover:border-cyan-500/40'
                    : 'bg-white/[0.04] border-white/10 text-slate-200 hover:text-cyan-400 hover:border-cyan-500/40'
                }`}
                title="Notifications"
                aria-label="Notifications"
              >
                <Bell className="w-4 h-4" />
                <span className="absolute top-2 right-2 w-1.5 h-1.5 rounded-full bg-cyan-400" />
              </button>

              <AnimatePresence>
                {notifDropdownOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 8, scale: 0.97 }}
                    transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 mt-3 w-80 rounded-2xl glass-card p-4 z-50"
                  >
                    <div className="flex items-center justify-between pb-3 border-b border-white/10">
                      <span className="text-[10px] font-bold text-neutral-900 dark:text-white uppercase tracking-[0.18em]">
                        Notifications
                      </span>
                      <span className="text-[10px] font-semibold text-amber-600 dark:text-amber-300">
                        2 New
                      </span>
                    </div>
                    <div className="divide-y divide-white/5 max-h-72 overflow-y-auto mt-2">
                      {MOCK_NOTIFICATIONS.map(n => (
                        <Link
                          key={n.id}
                          to={n.link}
                          onClick={() => setNotifDropdownOpen(false)}
                          className="block py-3 px-2 rounded-xl hover:bg-black/5 dark:hover:bg-white/5 transition-colors"
                        >
                          <h5 className="text-xs font-semibold text-neutral-900 dark:text-white">{n.title}</h5>
                          <p className="text-[11px] text-neutral-600 dark:text-slate-400 mt-0.5 line-clamp-2">{n.message}</p>
                          <span className="text-[9px] text-amber-600/90 dark:text-amber-400/80 mt-1 block font-mono uppercase tracking-wider">{n.time}</span>
                        </Link>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Account — sign-in (authenticated) */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  onClick={() => setProfileDropdownOpen(!profileDropdownOpen)}
                  className={`flex items-center gap-2 p-1 pl-1 pr-2.5 rounded-full border transition-all text-left ${
                    isScrolled
                      ? 'bg-white/[0.04] border-neutral-200 dark:border-white/10 hover:border-amber-500/40 dark:hover:border-amber-500/40'
                      : 'bg-white/[0.04] border-white/10 hover:border-amber-500/40'
                  }`}
                >
                  <img
                    src={currentUser?.avatar}
                    alt={currentUser?.name || 'User'}
                    className="w-8 h-8 rounded-full object-cover border border-cyan-500/30"
                  />
                  <ChevronDown className="w-3.5 h-3.5 text-neutral-500 dark:text-slate-400 hidden sm:block" />
                </button>

                <AnimatePresence>
                  {profileDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.97 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute right-0 mt-3 w-60 rounded-2xl glass-card p-2 z-50"
                    >
                      <div className="p-3 border-b border-white/10">
                        <p className="text-xs font-bold text-neutral-900 dark:text-white truncate">{currentUser?.name}</p>
                        <p className="text-[11px] text-neutral-500 dark:text-slate-400 truncate">{currentUser?.email}</p>
                        <div className="mt-2">
                          <Badge variant="cyan" size="sm" dot>
                            {userRole.toUpperCase()} ACCOUNT
                          </Badge>
                        </div>
                      </div>

                      <div className="py-1">
                        <Link
                          to={getDashboardPath()}
                          className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
                        >
                          <LayoutDashboard className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          <span>Go to Dashboard</span>
                        </Link>

                        {userRole === 'host' && (
                          <Link
                            to="/host/add-car"
                            className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
                          >
                            <PlusCircle className="w-4 h-4 text-emerald-500 dark:text-emerald-400" />
                            <span>List New Car</span>
                          </Link>
                        )}

                        <Link
                          to="/guest/bookings"
                          className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
                        >
                          <Car className="w-4 h-4 text-indigo-500 dark:text-indigo-400" />
                          <span>My Bookings</span>
                        </Link>

                        <Link
                          to="/guest/messages"
                          className="flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-neutral-700 dark:text-slate-200 hover:text-amber-600 dark:hover:text-white hover:bg-black/5 dark:hover:bg-white/5 rounded-lg transition-colors"
                        >
                          <MessageSquare className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                          <span>Messages</span>
                        </Link>
                      </div>

                      <div className="pt-1 border-t border-white/10">
                        <button
                          onClick={logout}
                          className="w-full flex items-center gap-2.5 px-3 py-2 text-xs font-semibold text-rose-600 dark:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors"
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
                  <Button
                    variant="ghost"
                    size="sm"
                    className={isScrolled ? 'text-neutral-600 dark:text-slate-300 hover:text-neutral-900 dark:hover:text-white' : ''}
                  >
                    Log In
                  </Button>
                </Link>
                <Link to="/register">
                  <Button variant="primary" size="sm">Sign Up</Button>
                </Link>
              </div>
            )}

            {/* Mobile menu button */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`lg:hidden p-2.5 rounded-full border ${
                isScrolled
                  ? 'bg-white/[0.04] border-neutral-200 dark:border-white/10 text-neutral-700 dark:text-slate-200 hover:text-white'
                  : 'bg-white/[0.04] border-white/10 text-slate-200 hover:text-white'
              }`}
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile full-screen menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden fixed inset-0 z-40 bg-dark-950/96 backdrop-blur-2xl flex flex-col"
          >
            <div className="px-6 pt-2 pb-4 flex items-center justify-between">
              {brand}
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2.5 rounded-full bg-white/[0.04] border border-white/10 text-slate-200"
                aria-label="Close Menu"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <nav className="flex-1 flex flex-col justify-center px-8">
              <span className="kicker text-slate-500 mb-6">MENU</span>
              {navLinks.map((link, i) => (
                <motion.div
                  key={link.name}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 * i, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  <Link
                    to={link.href}
                    className={`display block text-4xl py-3 tracking-tight transition-colors ${
                      location.pathname === link.href ? 'text-cyan-400' : 'text-white hover:text-cyan-400'
                    }`}
                  >
                    {link.name}
                  </Link>
                </motion.div>
              ))}
            </nav>

            <div className="px-8 pb-10">
              <div className="border-t border-white/10 pt-6 flex flex-col gap-3">
                {isAuthenticated ? (
                  <Link to={getDashboardPath()}>
                    <Button variant="primary" size="lg" className="w-full">
                      Open Dashboard
                    </Button>
                  </Link>
                ) : (
                  <div className="flex gap-3">
                    <Link to="/login" className="flex-1">
                      <Button variant="secondary" size="lg" className="w-full">Log In</Button>
                    </Link>
                    <Link to="/register" className="flex-1">
                      <Button variant="primary" size="lg" className="w-full">Sign Up</Button>
                    </Link>
                  </div>
                )}
                <div className="flex items-center justify-center gap-4 pt-3 text-slate-500">
                  <Sparkles className="w-4 h-4 text-cyan-500/70" />
                  <span className="kicker">Premium P2P Mobility</span>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
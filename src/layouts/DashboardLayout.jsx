import React, { useState } from 'react';
import { Outlet, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import DashboardSidebar from '../components/navigation/DashboardSidebar';
import MobileNav from '../components/navigation/MobileNav';
import DemoRoleSwitcher from '../components/navigation/DemoRoleSwitcher';
import { Car, Menu, Bell, Sun, Moon, ArrowLeft } from 'lucide-react';
import Badge from '../components/common/Badge';

export default function DashboardLayout() {
  const { currentUser, userRole } = useAuth();
  const { toggleTheme, isDark } = useTheme();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950 text-neutral-900 dark:text-slate-100 pb-16 lg:pb-0 bg-noise">
      {/* Top Dashboard Bar */}
      <header className="sticky top-0 z-30 glass-panel px-4 sm:px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="lg:hidden p-2 rounded-full bg-neutral-200 dark:bg-dark-900 border border-neutral-300 dark:border-white/10 text-neutral-600 dark:text-slate-300 hover:text-neutral-900 dark:hover:text-white"
            aria-label="Toggle Dashboard Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-cyan-500 text-dark-950 flex items-center justify-center">
              <Car className="w-4 h-4" strokeWidth={2.4} />
            </div>
            <span className="display text-base font-black text-neutral-900 dark:text-white hidden sm:inline">
              DRIVE<span className="text-cyan-400">SHARE</span>
            </span>
          </Link>

          <div className="h-4 w-px bg-neutral-300 dark:bg-white/15 hidden sm:block" />

          <Badge variant={userRole === 'admin' ? 'rose' : userRole === 'host' ? 'superhost' : 'cyan'} size="sm">
            {userRole.toUpperCase()} · {currentUser?.name || 'Portal'}
          </Badge>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggleTheme}
            className="p-2.5 rounded-full bg-neutral-200 dark:bg-dark-900 border border-neutral-300 dark:border-white/10 text-neutral-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400"
            title={isDark ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            to="/guest/notifications"
            className="relative p-2.5 rounded-full bg-neutral-200 dark:bg-dark-900 border border-neutral-300 dark:border-white/10 text-neutral-600 dark:text-slate-300 hover:text-amber-500 dark:hover:text-amber-400"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400" />
          </Link>

          <Link
            to="/"
            className="hidden sm:flex items-center gap-1.5 text-[11px] font-semibold text-neutral-600 dark:text-slate-400 hover:text-neutral-900 dark:hover:text-white px-3.5 py-2 rounded-full border border-neutral-300 dark:border-white/10 bg-neutral-200 dark:bg-dark-900"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Main Site</span>
          </Link>
        </div>
      </header>

      {/* Body */}
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop */}
        <div className="hidden lg:block py-4 pl-4">
          <div className="h-full rounded-2xl overflow-hidden">
            <DashboardSidebar />
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 bg-slate-950/50 dark:bg-dark-950/80 backdrop-blur-sm"
            />
            <div className="relative w-64 max-w-xs h-full z-10">
              <DashboardSidebar onClose={() => setMobileSidebarOpen(false)} />
            </div>
          </div>
        )}

        {/* Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      <MobileNav />
      <DemoRoleSwitcher />
    </div>
  );
}
import React, { useState } from 'react';
import { Outlet, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';
import DashboardSidebar from '../components/navigation/DashboardSidebar';
import MobileNav from '../components/navigation/MobileNav';
import DemoRoleSwitcher from '../components/navigation/DemoRoleSwitcher';
import { Car, Menu, Bell, Sun, Moon, ArrowLeft, Shield } from 'lucide-react';
import Badge from '../components/common/Badge';

export default function DashboardLayout() {
  const { currentUser, userRole } = useAuth();
  const { toggleTheme, isDark } = useTheme();
  const [mobileSidebarOpen, setMobileSidebarOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col bg-dark-950 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-300 pb-16 lg:pb-0">
      {/* Top Dashboard Header Bar */}
      <header className="sticky top-0 z-30 bg-dark-950/90 border-b border-white/10 backdrop-blur-xl px-4 sm:px-6 py-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <button
            onClick={() => setMobileSidebarOpen(!mobileSidebarOpen)}
            className="lg:hidden p-2 rounded-xl bg-dark-900 border border-white/10 text-slate-300 hover:text-white"
            aria-label="Toggle Dashboard Menu"
          >
            <Menu className="w-5 h-5" />
          </button>

          <Link to="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 flex items-center justify-center">
              <div className="w-full h-full bg-dark-950 rounded-[6px] flex items-center justify-center">
                <Car className="w-4 h-4 text-cyan-400" />
              </div>
            </div>
            <span className="text-base font-black text-white font-display hidden sm:inline">
              DRIVE<span className="text-cyan-400">SHARE</span>
            </span>
          </Link>

          <div className="h-4 w-px bg-white/15 hidden sm:block" />

          <Badge variant={userRole === 'admin' ? 'rose' : userRole === 'host' ? 'superhost' : 'cyan'} size="sm">
            {userRole.toUpperCase()} DASHBOARD
          </Badge>
        </div>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={toggleTheme}
            className="p-2 rounded-xl bg-dark-900 border border-white/10 text-slate-300 hover:text-amber-400"
            title="Toggle theme"
          >
            {isDark ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
          </button>

          <Link
            to="/guest/notifications"
            className="p-2 rounded-xl bg-dark-900 border border-white/10 text-slate-300 hover:text-cyan-400 relative"
          >
            <Bell className="w-4 h-4" />
            <span className="absolute top-1.5 right-1.5 w-2 h-2 rounded-full bg-cyan-400" />
          </Link>

          <Link
            to="/"
            className="text-xs font-semibold text-slate-400 hover:text-white hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/10 bg-dark-900"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Main Site</span>
          </Link>
        </div>
      </header>

      {/* Body with Sidebar & Content */}
      <div className="flex flex-1 overflow-hidden">
        {/* Desktop Sidebar */}
        <div className="hidden lg:block">
          <DashboardSidebar />
        </div>

        {/* Mobile Drawer Sidebar */}
        {mobileSidebarOpen && (
          <div className="lg:hidden fixed inset-0 z-50 flex">
            <div
              onClick={() => setMobileSidebarOpen(false)}
              className="fixed inset-0 bg-dark-950/80 backdrop-blur-sm"
            />
            <div className="relative w-64 max-w-xs h-full z-10">
              <DashboardSidebar onClose={() => setMobileSidebarOpen(false)} />
            </div>
          </div>
        )}

        {/* Main Dashboard Content */}
        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
          <Outlet />
        </main>
      </div>

      <MobileNav />
      <DemoRoleSwitcher />
    </div>
  );
}

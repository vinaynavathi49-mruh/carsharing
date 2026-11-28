import React from 'react';
import { Outlet } from 'react-router-dom';
import Navbar from '../components/navigation/Navbar';
import Footer from '../components/navigation/Footer';
import MobileNav from '../components/navigation/MobileNav';
import DemoRoleSwitcher from '../components/navigation/DemoRoleSwitcher';

export default function MainLayout() {
  return (
    <div className="min-h-screen flex flex-col bg-slate-50 dark:bg-dark-950 text-neutral-900 dark:text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-300">
      <Navbar />
      <main className="flex-1 pt-20">
        <Outlet />
      </main>
      <Footer />
      <MobileNav />
      <DemoRoleSwitcher />
    </div>
  );
}

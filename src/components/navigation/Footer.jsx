import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Send } from 'lucide-react';
import Button from '../common/Button';
import { useToast } from '../../context/ToastContext';

const COLUMNS = [
  {
    title: 'Explore Fleet',
    links: [
      { label: 'Supercars', to: '/explore?category=Supercar' },
      { label: 'Electric EV Fleet', to: '/explore?category=Electric' },
      { label: 'Luxury Sedans', to: '/explore?category=Luxury' },
      { label: 'Off-Road 4×4s', to: '/explore?category=Off-Road' },
      { label: 'Luxury SUVs', to: '/explore?category=SUV' },
    ],
  },
  {
    title: 'Top Locations',
    links: [
      { label: 'Bengaluru', to: '/explore?city=Bengaluru' },
      { label: 'Mumbai', to: '/explore?city=Mumbai' },
      { label: 'Delhi NCR', to: '/explore?city=Delhi' },
      { label: 'Goa', to: '/explore?city=Goa' },
      { label: 'Hyderabad', to: '/explore?city=Hyderabad' },
    ],
  },
  {
    title: 'Drivers & Hosts',
    links: [
      { label: 'List Your Vehicle', to: '/become-host' },
      { label: 'How DriveShare Works', to: '/how-it-works' },
      { label: 'Insurance Protection', to: '/about' },
      { label: 'Verified Host Community', to: '/about' },
      { label: 'Support Hub', to: '/contact' },
    ],
  },
];

export default function Footer() {
  const { addToast } = useToast();

  return (
    <footer className="bg-slate-50 dark:bg-dark-950 border-t border-neutral-200 dark:border-white/10 text-neutral-600 dark:text-slate-400 relative overflow-hidden bg-noise">
      {/* Ambient glow */}
      <div className="absolute -top-48 left-1/2 -translate-x-1/2 w-[720px] h-[360px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-5 sm:px-8 pt-20 pb-10 relative z-10">
        {/* Newsletter band */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-14 border-b border-neutral-200 dark:border-white/10">
          <div className="max-w-md">
            <span className="kicker text-cyan-400 mb-3 block">Stay In The Loop</span>
            <h3 className="display text-2xl sm:text-3xl text-neutral-900 dark:text-white leading-tight">
              Curated drives,<br />delivered weekly.
            </h3>
          </div>
          <form
            onSubmit={(e) => {
              e.preventDefault();
              addToast({ title: 'Subscribed', message: 'You will hear about the best cars first.', type: 'info' });
            }}
            className="flex gap-2 w-full lg:max-w-sm"
          >
            <input
              type="email"
              placeholder="Your email address"
              required
              className="bg-neutral-200 dark:bg-dark-900 border border-neutral-300 dark:border-white/10 rounded-full px-5 py-3 text-xs text-neutral-900 dark:text-white placeholder-neutral-500 dark:placeholder-slate-500 focus:outline-none focus:border-cyan-500/50 flex-1"
            />
            <Button type="submit" variant="primary" size="md" icon={Send} iconPosition="right">
              Join
            </Button>
          </form>
        </div>

        {/* Link columns */}
        <div className="grid grid-cols-2 lg:grid-cols-12 gap-10 py-14">
          <div className="col-span-2 lg:col-span-5 space-y-5">
            <Link to="/" className="flex items-center gap-2.5">
              <span className="display text-2xl font-black tracking-tight text-neutral-900 dark:text-white leading-none">
                DRIVE<span className="text-cyan-400">SHARE</span>
              </span>
            </Link>
            <p className="text-sm text-neutral-600 dark:text-slate-400 max-w-sm leading-relaxed">
              India's premium peer-to-peer mobility platform. Rent exceptional luxury, supercar, and electric vehicles directly from verified owners.
            </p>
            <Link
              to="/become-host"
              className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.14em] text-cyan-400 hover:text-cyan-500 dark:hover:text-cyan-300 border-b border-cyan-500/30 pb-1"
            >
              List Your Car <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {COLUMNS.map(col => (
            <div key={col.title} className="lg:col-span-2">
              <h4 className="kicker text-neutral-900 dark:text-slate-200 mb-5">{col.title}</h4>
              <ul className="space-y-3 text-xs">
                {col.links.map(l => (
                  <li key={l.label}>
                    <Link to={l.to} className="hover:text-cyan-400 transition-colors">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-neutral-200 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] text-neutral-500 dark:text-slate-500">
          <p>© 2026 DriveShare Mobility Technologies India Pvt. Ltd.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-neutral-900 dark:hover:text-white transition-colors">Terms of Service</Link>
            <span className="uppercase tracking-[0.2em] font-mono">P2P Mobility</span>
          </div>
        </div>
      </div>

      {/* Giant wordmark */}
      <div className="relative z-0 select-none pointer-events-none overflow-hidden -mb-6 sm:-mb-10" aria-hidden="true">
        <span className="display block text-center font-black leading-none tracking-tight text-neutral-900/[0.04] dark:text-white/[0.03] text-[18vw] whitespace-nowrap">
          DRIVE SHARE
        </span>
      </div>
    </footer>
  );
}
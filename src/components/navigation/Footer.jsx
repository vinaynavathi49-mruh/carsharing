import React from 'react';
import { Link } from 'react-router-dom';
import { Car, Shield, Award, HeartHandshake, PhoneCall, Mail, MapPin, Send, ArrowRight } from 'lucide-react';
import Button from '../common/Button';

export default function Footer() {
  return (
    <footer className="bg-dark-950 border-t border-white/10 text-slate-400 relative overflow-hidden">
      {/* Ambient background glow */}
      <div className="absolute -top-40 left-1/2 -translate-x-1/2 w-[600px] h-[300px] bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 pb-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/10">
          {/* Col 1: Brand & Tagline */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 shadow-glow-cyan flex items-center justify-center">
                <div className="w-full h-full bg-dark-950 rounded-[10px] flex items-center justify-center">
                  <Car className="w-4 h-4 text-cyan-400" />
                </div>
              </div>
              <span className="text-xl font-black tracking-tight text-white font-display">
                DRIVE<span className="text-cyan-400">SHARE</span>
              </span>
            </Link>

            <p className="text-sm text-slate-300 max-w-sm leading-relaxed">
              India's premier peer-to-peer mobility platform. Experience luxury, supercar performance, and electric freedom directly from verified passionate owners.
            </p>

            <div className="pt-2">
              <span className="text-xs font-semibold text-white uppercase tracking-wider block mb-2">
                Stay updated with curated drives
              </span>
              <form onSubmit={(e) => { e.preventDefault(); alert("Subscribed to DriveShare newsletter!"); }} className="flex gap-2 max-w-md">
                <input
                  type="email"
                  placeholder="Enter your email"
                  required
                  className="bg-dark-900 border border-white/15 rounded-xl px-3.5 py-2 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-cyan-400 flex-1"
                />
                <Button type="submit" variant="primary" size="sm" icon={Send} iconPosition="right">
                  Join
                </Button>
              </form>
            </div>
          </div>

          {/* Col 2: Discovery */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Explore Fleet
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/explore?category=Supercar" className="hover:text-cyan-400 transition-colors">Supercars</Link></li>
              <li><Link to="/explore?category=Electric" className="hover:text-cyan-400 transition-colors">Electric EV Fleet</Link></li>
              <li><Link to="/explore?category=Luxury" className="hover:text-cyan-400 transition-colors">Luxury Sedans</Link></li>
              <li><Link to="/explore?category=Off-Road" className="hover:text-cyan-400 transition-colors">Off-Road 4x4s</Link></li>
              <li><Link to="/explore?category=SUV" className="hover:text-cyan-400 transition-colors">Luxury SUVs</Link></li>
              <li><Link to="/explore" className="text-cyan-400 font-semibold flex items-center gap-1 hover:underline mt-1">View All 2,500+ Cars <ArrowRight className="w-3 h-3" /></Link></li>
            </ul>
          </div>

          {/* Col 3: Cities */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Top Locations
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/explore?city=Bengaluru" className="hover:text-cyan-400 transition-colors">Bengaluru (Silicon Valley)</Link></li>
              <li><Link to="/explore?city=Mumbai" className="hover:text-cyan-400 transition-colors">Mumbai (Sea Link & BKC)</Link></li>
              <li><Link to="/explore?city=Delhi" className="hover:text-cyan-400 transition-colors">Delhi NCR (Aerocity)</Link></li>
              <li><Link to="/explore?city=Goa" className="hover:text-cyan-400 transition-colors">Goa (Beaches & Coastal)</Link></li>
              <li><Link to="/explore?city=Hyderabad" className="hover:text-cyan-400 transition-colors">Hyderabad (Jubilee Hills)</Link></li>
              <li><Link to="/explore?city=Pune" className="hover:text-cyan-400 transition-colors">Pune & Lonavala</Link></li>
            </ul>
          </div>

          {/* Col 4: Hosting & Trust */}
          <div>
            <h4 className="text-xs font-bold text-white uppercase tracking-wider mb-4">
              Hosting & Trust
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li><Link to="/become-host" className="hover:text-cyan-400 transition-colors">List Your Vehicle</Link></li>
              <li><Link to="/how-it-works" className="hover:text-cyan-400 transition-colors">How DriveShare Works</Link></li>
              <li><Link to="/about" className="hover:text-cyan-400 transition-colors">₹50L Insurance Protection</Link></li>
              <li><Link to="/contact" className="hover:text-cyan-400 transition-colors">24/7 Roadside Assistance</Link></li>
              <li><Link to="/about" className="hover:text-cyan-400 transition-colors">Verified Host Community</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 DriveShare Mobility Technologies India Pvt. Ltd. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/about" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/about" className="hover:text-white transition-colors">Terms of Service</Link>
            <Link to="/contact" className="hover:text-white transition-colors">Support Hub</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

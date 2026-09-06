import React from 'react';
import Badge from '../../components/common/Badge';
import { ShieldCheck, Award, HeartHandshake, Car, Sparkles, MapPin } from 'lucide-react';

export default function About() {
  const leadership = [
    {
      name: "Aditya Roy Kapoor",
      role: "Co-Founder & CEO",
      avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80",
      bio: "Former automotive executive and tech entrepreneur with a vision to democratize luxury mobility across India."
    },
    {
      name: "Sneha Sen",
      role: "Chief Technology Officer",
      avatar: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80",
      bio: "Pioneered real-time telematics and digital keyless access systems for high-performance fleets."
    },
    {
      name: "Vikramaditya Singhania",
      role: "VP of Trust & Safety",
      avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
      bio: "Oversees underwriting, guest vetting algorithms, and our ₹50 Lakh host protection guarantee."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
      {/* Story & Vision */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="cyan" size="sm">ABOUT DRIVESHARE</Badge>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight font-display">
          Redefining How India Drives & Shares.
        </h1>
        <p className="text-base text-slate-300 leading-relaxed">
          Founded in Bengaluru, DriveShare was born from a simple belief: the world's most exhilarating cars shouldn't spend 95% of their lives parked in driveways.
        </p>
      </div>

      {/* Metrics Banner */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 p-8 rounded-3xl bg-dark-900/80 border border-white/10 text-center">
        <div>
          <div className="text-3xl sm:text-4xl font-black text-white font-display">25,000+</div>
          <div className="text-xs text-slate-400 mt-1">Trips Completed</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-black text-cyan-400 font-display">2,500+</div>
          <div className="text-xs text-slate-400 mt-1">Verified Vehicles</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-black text-emerald-400 font-display">₹15 Cr+</div>
          <div className="text-xs text-slate-400 mt-1">Paid Out to Hosts</div>
        </div>
        <div>
          <div className="text-3xl sm:text-4xl font-black text-amber-400 font-display">4.94 ★</div>
          <div className="text-xs text-slate-400 mt-1">Average Guest Score</div>
        </div>
      </div>

      {/* Leadership Team */}
      <div className="space-y-8">
        <div className="text-center">
          <Badge variant="cyan" size="sm" className="mb-2">OUR LEADERSHIP</Badge>
          <h2 className="text-3xl font-bold text-white font-display">Behind the Platform</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {leadership.map((member, idx) => (
            <div key={idx} className="p-6 rounded-2xl bg-dark-900/70 border border-white/10 backdrop-blur-xl text-center space-y-4">
              <img
                src={member.avatar}
                alt={member.name}
                className="w-20 h-20 rounded-full object-cover mx-auto border-2 border-cyan-500/40"
              />
              <div>
                <h3 className="text-base font-bold text-white">{member.name}</h3>
                <span className="text-xs font-semibold text-cyan-400">{member.role}</span>
              </div>
              <p className="text-xs text-slate-400 leading-relaxed">{member.bio}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

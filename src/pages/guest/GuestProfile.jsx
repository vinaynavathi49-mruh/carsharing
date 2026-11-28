import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import { User, Mail, Phone, MapPin, ShieldCheck, Award, Save, Camera } from 'lucide-react';

export default function GuestProfile() {
  const { currentUser, updateProfile } = useAuth();
  const { addToast } = useToast();

  const [name, setName] = useState(currentUser?.name || 'Rahul Sharma');
  const [phone, setPhone] = useState(currentUser?.phone || '+91 98765 43210');
  const [city, setCity] = useState(currentUser?.city || 'Bengaluru');
  const [license, setLicense] = useState(currentUser?.drivingLicenseNumber || 'KA-01-20210084920');

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({
      name,
      phone,
      city,
      drivingLicenseNumber: license
    });
    addToast({
      title: 'Profile Updated',
      message: 'Your guest credentials have been saved.',
      type: 'success'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-10 pb-12">
      <SectionHeading
        kicker="Account Details"
        title="Guest Profile"
        titleAccent="& Verification."
        description="Manage your personal details, verified driving license, and emergency contact."
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <Reveal className="md:col-span-4">
          <div className="p-6 rounded-3xl glass-card text-center space-y-4">
            <div className="relative w-24 h-24 mx-auto">
              <img
                src={currentUser?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80"}
                alt={currentUser?.name}
                className="w-full h-full rounded-2xl object-cover border-2 border-cyan-500/50 shadow-glow-cyan"
              />
              <button
                onClick={() => alert("Upload new avatar")}
                className="absolute -bottom-1 -right-1 p-1.5 rounded-lg bg-cyan-500 text-dark-950 hover:bg-cyan-400 transition-colors shadow"
                title="Change Photo"
              >
                <Camera className="w-3.5 h-3.5" />
              </button>
            </div>

            <div>
              <h3 className="display text-lg text-white">{currentUser?.name}</h3>
              <span className="text-xs text-cyan-400 font-mono">{currentUser?.email}</span>
            </div>

            <div className="pt-3 border-t border-white/[0.08] space-y-2 text-left text-xs">
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Government ID</span>
                <Badge variant="emerald" size="sm">VERIFIED</Badge>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5"><ShieldCheck className="w-4 h-4 text-emerald-400" /> Driving License</span>
                <Badge variant="emerald" size="sm">ACTIVE</Badge>
              </div>
              <div className="flex items-center justify-between text-slate-300">
                <span className="flex items-center gap-1.5"><Award className="w-4 h-4 text-amber-400" /> Driver Rating</span>
                <span className="font-bold text-white">4.95 ★</span>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-8">
          <div className="p-6 sm:p-8 rounded-3xl glass-card">
            <form onSubmit={handleSave} className="space-y-4">
              <span className="kicker text-cyan-400 block mb-4 pb-3 border-b border-white/[0.08]">
                Personal Information
              </span>

              <div>
                <label className="kicker text-slate-500 block mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="kicker text-slate-500 block mb-1.5">
                    Mobile Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>

                <div>
                  <label className="kicker text-slate-500 block mb-1.5">
                    City
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="kicker text-slate-500 block mb-1.5">
                  Indian Driving License Number (DL)
                </label>
                <input
                  type="text"
                  required
                  value={license}
                  onChange={(e) => setLicense(e.target.value)}
                  className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="pt-4">
                <Button
                  type="submit"
                  variant="primary"
                  size="md"
                  icon={Save}
                  className="shadow-glow-cyan"
                >
                  Save Changes
                </Button>
              </div>
            </form>
          </div>
        </Reveal>
      </div>
    </div>
  );
}
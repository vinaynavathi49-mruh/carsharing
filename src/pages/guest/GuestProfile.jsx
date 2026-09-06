import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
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
    <div className="max-w-4xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="cyan" size="sm" className="mb-1.5">ACCOUNT DETAILS</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Guest Profile & Verification
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Manage your personal details, verified driving license, and emergency contact.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Column: Avatar & Trust Verification */}
        <div className="md:col-span-4 p-6 rounded-3xl bg-dark-900 border border-white/10 text-center space-y-4">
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
            <h3 className="text-base font-bold text-white">{currentUser?.name}</h3>
            <span className="text-xs text-cyan-400 font-mono">{currentUser?.email}</span>
          </div>

          <div className="pt-3 border-t border-white/10 space-y-2 text-left text-xs">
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

        {/* Right Column: Edit Profile Form */}
        <div className="md:col-span-8 p-6 sm:p-8 rounded-3xl bg-dark-900 border border-white/15">
          <form onSubmit={handleSave} className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-white/10">
              Personal Information
            </h3>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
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
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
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
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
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
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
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
      </div>
    </div>
  );
}

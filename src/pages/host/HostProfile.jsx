import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { User, ShieldCheck, Award, CreditCard, Save, Sparkles, Phone, Mail, MapPin } from 'lucide-react';

export default function HostProfile() {
  const { currentUser, updateProfile } = useAuth();
  const { addToast } = useToast();

  const [name, setName] = useState(currentUser?.name || 'Vikramaditya Rao');
  const [phone, setPhone] = useState(currentUser?.phone || '+91 99887 76655');
  const [city, setCity] = useState(currentUser?.city || 'Bengaluru');
  const [bankAccount, setBankAccount] = useState('HDFC Bank •••• 8841 (IFSC: HDFC0000128)');
  const [upiId, setUpiId] = useState('vikramrao@okhdfcbank');

  const handleSave = (e) => {
    e.preventDefault();
    updateProfile({ name, phone, city });
    addToast({
      title: 'Host Profile Saved',
      message: 'Your host credentials and payout methods have been updated.',
      type: 'success'
    });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-12">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="superhost" size="sm" className="mb-1.5">SUPERHOST CREDENTIALS</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Host Profile & Banking
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Superhost badge active • 99% Response Rate • Verified Fleet Partner
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        {/* Left Card: Superhost Metrics */}
        <div className="md:col-span-4 p-6 rounded-3xl bg-dark-900 border border-white/10 text-center space-y-4">
          <img
            src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"}
            alt={currentUser?.name}
            className="w-24 h-24 rounded-2xl object-cover mx-auto border-2 border-amber-500/50 shadow-glow-cyan"
          />

          <div>
            <h3 className="text-base font-bold text-white">{currentUser?.name}</h3>
            <span className="text-xs text-amber-400 font-bold flex items-center justify-center gap-1 mt-0.5">
              <Award className="w-3.5 h-3.5" /> Superhost
            </span>
          </div>

          <div className="pt-3 border-t border-white/10 space-y-2 text-left text-xs">
            <div className="flex justify-between text-slate-300">
              <span>Total Fleet Trips</span>
              <strong className="text-white">184 Trips</strong>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Response Rate</span>
              <strong className="text-emerald-400">99%</strong>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>Response Time</span>
              <strong className="text-white">&lt; 10 mins</strong>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>5-Star Rating</span>
              <strong className="text-amber-400">4.98 ★</strong>
            </div>
          </div>
        </div>

        {/* Right Card: Host Info & Payout Details Form */}
        <div className="md:col-span-8 p-6 sm:p-8 rounded-3xl bg-dark-900 border border-white/15">
          <form onSubmit={handleSave} className="space-y-4">
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-4 pb-2 border-b border-white/10">
              Host Personal Information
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
                  Phone Number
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
                  Operating City Hub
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

            <h3 className="text-sm font-bold text-white uppercase tracking-wider mt-6 mb-4 pb-2 border-b border-white/10">
              Banking & Direct Payout Details
            </h3>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                Bank Account Details (NEFT/RTGS Direct Deposit)
              </label>
              <input
                type="text"
                required
                value={bankAccount}
                onChange={(e) => setBankAccount(e.target.value)}
                className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                Instant UPI VPA (Optional Backup)
              </label>
              <input
                type="text"
                value={upiId}
                onChange={(e) => setUpiId(e.target.value)}
                className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div className="pt-4">
              <Button
                type="submit"
                variant="primary"
                size="md"
                icon={Save}
                className="shadow-glow-cyan font-bold"
              >
                Update Host Profile
              </Button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

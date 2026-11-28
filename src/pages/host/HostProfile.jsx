import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import { User, ShieldCheck, Award, CreditCard, Save, Phone, MapPin } from 'lucide-react';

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
    <div className="max-w-4xl mx-auto space-y-10 pb-16">
      <SectionHeading
        kicker="Superhost Credentials"
        title="Host Profile & Banking"
        description="Superhost badge active • 99% Response Rate • Verified Fleet Partner"
      />

      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        <Reveal className="md:col-span-4">
          <div className="p-6 rounded-3xl glass-card text-center space-y-5">
            <img
              src={currentUser?.avatar || "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80"}
              alt={currentUser?.name}
              className="w-24 h-24 rounded-3xl object-cover mx-auto border-2 border-amber-500/40 shadow-glow-cyan"
            />

            <div>
              <h3 className="display text-lg text-white">{currentUser?.name}</h3>
              <span className="inline-flex items-center gap-1.5 text-xs text-amber-400 font-bold mt-1">
                <Award className="w-3.5 h-3.5" /> Superhost
              </span>
            </div>

            <div className="pt-4 border-t border-white/[0.07] space-y-3 text-left text-xs">
              <div className="flex justify-between text-slate-300">
                <span>Total Fleet Trips</span>
                <strong className="text-white">184 Trips</strong>
              </div>
              <div className="flex justify-between text-slate-300">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-cyan-400" />
                  Response Rate
                </span>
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
        </Reveal>

        <Reveal delay={0.1} className="md:col-span-8">
          <div className="rounded-3xl glass-card p-6 sm:p-8">
            <form onSubmit={handleSave} className="space-y-4">
              <div className="flex items-center gap-3 pb-4 mb-5 border-b border-white/[0.07]">
                <span className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center shrink-0">
                  <User className="w-4 h-4" />
                </span>
                <div>
                  <span className="kicker text-slate-500 block">Identity</span>
                  <h3 className="display text-lg text-white tracking-tight">Host Personal Information</h3>
                </div>
              </div>

              <div>
                <label className="kicker text-slate-400 block mb-1.5">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full bg-dark-950/60 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="flex items-center gap-1.5 kicker text-slate-400 mb-1.5">
                    <Phone className="w-3 h-3 text-cyan-400" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-dark-950/60 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                  />
                </div>

                <div>
                  <label className="flex items-center gap-1.5 kicker text-slate-400 mb-1.5">
                    <MapPin className="w-3 h-3 text-cyan-400" />
                    Operating City Hub
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full bg-dark-950/60 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-500/50 transition-colors"
                  />
                </div>
              </div>

              <div className="flex items-center gap-3 pb-4 mb-5 mt-8 border-b border-white/[0.07]">
                <span className="w-8 h-8 rounded-xl bg-cyan-500/10 border border-cyan-500/25 text-cyan-400 flex items-center justify-center shrink-0">
                  <CreditCard className="w-4 h-4" />
                </span>
                <div>
                  <span className="kicker text-slate-500 block">Payouts</span>
                  <h3 className="display text-lg text-white tracking-tight">Banking & Direct Payout Details</h3>
                </div>
              </div>

              <div>
                <label className="kicker text-slate-400 block mb-1.5">
                  Bank Account Details (NEFT/RTGS Direct Deposit)
                </label>
                <input
                  type="text"
                  required
                  value={bankAccount}
                  onChange={(e) => setBankAccount(e.target.value)}
                  className="w-full bg-dark-950/60 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
              </div>

              <div>
                <label className="kicker text-slate-400 block mb-1.5">
                  Instant UPI VPA (Optional Backup)
                </label>
                <input
                  type="text"
                  value={upiId}
                  onChange={(e) => setUpiId(e.target.value)}
                  className="w-full bg-dark-950/60 border border-white/[0.1] rounded-xl px-3.5 py-2.5 text-xs text-white font-mono focus:outline-none focus:border-cyan-500/50 transition-colors"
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
        </Reveal>
      </div>
    </div>
  );
}
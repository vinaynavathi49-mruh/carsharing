import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Car, Lock, Mail, User, Phone, MapPin, ArrowRight, ShieldCheck, KeyRound } from 'lucide-react';

export default function Register() {
  const { register } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [role, setRole] = useState('guest'); // guest, host
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    city: 'Bengaluru',
    password: '',
    confirmPassword: ''
  });
  const [agreeTerms, setAgreeTerms] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (form.password !== form.confirmPassword) {
      addToast({
        title: 'Password Mismatch',
        message: 'Passwords do not match. Please verify.',
        type: 'error'
      });
      return;
    }

    setLoading(true);
    const res = await register({
      name: form.name,
      email: form.email,
      phone: form.phone,
      city: form.city,
      password: form.password,
      role
    });
    setLoading(false);

    if (!res.success) {
      addToast({
        title: 'Account creation failed',
        message: res.error || 'Unable to create your account.',
        type: 'error'
      });
      return;
    }

    addToast({
      title: 'Account Created!',
      message: `Welcome to DriveShare! Registered as ${role === 'host' ? 'Host' : 'Guest'}.`,
      type: 'success'
    });

    if (role === 'host') {
      navigate('/host/add-car');
    } else {
      navigate('/guest');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-dark-900 border border-white/15 shadow-2xl">
        {/* Left Column Brand */}
        <div className="lg:col-span-5 relative hidden lg:flex flex-col justify-between p-8 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950 overflow-hidden">
          <div className="absolute inset-0 opacity-40">
            <img
              src="https://images.unsplash.com/photo-1555215695-3004980ad54e?auto=format&fit=crop&w=1000&q=80"
              alt="BMW M4"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/70 to-transparent" />
          </div>

          <div className="relative z-10">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-tr from-cyan-500 to-indigo-600 p-0.5 flex items-center justify-center">
                <Car className="w-4 h-4 text-cyan-400" />
              </div>
              <span className="text-base font-black text-white font-display">
                DRIVE<span className="text-cyan-400">SHARE</span>
              </span>
            </Link>
          </div>

          <div className="relative z-10 space-y-2">
            <Badge variant="cyan" size="sm">JOIN 25,000+ MEMBERS</Badge>
            <h3 className="text-xl font-bold text-white font-display">
              The road is waiting for you.
            </h3>
            <p className="text-xs text-slate-300">
              Sign up to rent cars or share your own fleet across India.
            </p>
          </div>
        </div>

        {/* Right Column Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
              Create your account
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Already have an account?{' '}
              <Link to="/login" className="text-cyan-400 font-bold hover:underline">
                Sign in here
              </Link>
            </p>
          </div>

          {/* Role Choice Toggle */}
          <div>
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-2">
              I want to:
            </label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole('guest')}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  role === 'guest'
                    ? 'bg-cyan-500/15 border-cyan-500/50 shadow-glow-cyan text-white'
                    : 'bg-dark-950 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                <User className={`w-4 h-4 mb-1.5 ${role === 'guest' ? 'text-cyan-400' : 'text-slate-400'}`} />
                <strong className="text-xs block">Rent Cars (Guest)</strong>
                <span className="text-[10px] text-slate-400">Drive sports & luxury cars</span>
              </button>

              <button
                type="button"
                onClick={() => setRole('host')}
                className={`p-3.5 rounded-xl border text-left transition-all ${
                  role === 'host'
                    ? 'bg-amber-500/15 border-amber-500/50 shadow-glow-cyan text-white'
                    : 'bg-dark-950 border-white/10 text-slate-400 hover:text-white'
                }`}
              >
                <KeyRound className={`w-4 h-4 mb-1.5 ${role === 'host' ? 'text-amber-400' : 'text-slate-400'}`} />
                <strong className="text-xs block">List My Car (Host)</strong>
                <span className="text-[10px] text-slate-400">Earn up to ₹10L+ annually</span>
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                Full Legal Name
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  placeholder="Rahul Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-dark-950 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Email
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="email"
                    required
                    placeholder="rahul@example.com"
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="w-full bg-dark-950 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Mobile Number
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="tel"
                    required
                    placeholder="+91 98765 43210"
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    className="w-full bg-dark-950 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={form.password}
                    onChange={(e) => setForm({ ...form, password: e.target.value })}
                    className="w-full bg-dark-950 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Confirm Password
                </label>
                <div className="relative">
                  <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    value={form.confirmPassword}
                    onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
                    className="w-full bg-dark-950 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                  />
                </div>
              </div>
            </div>

            <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
              <input
                type="checkbox"
                checked={agreeTerms}
                onChange={(e) => setAgreeTerms(e.target.checked)}
                className="w-4 h-4 accent-cyan-400 rounded cursor-pointer"
              />
              <span>I agree to DriveShare Terms of Service & Privacy Policy</span>
            </label>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full shadow-glow-cyan font-bold"
              icon={ArrowRight}
              iconPosition="right"
            >
              Complete Registration
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

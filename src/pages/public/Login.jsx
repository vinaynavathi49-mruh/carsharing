import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { resetPassword } from '../../services/authService';
import Button from '../../components/common/Button';
import Badge from '../../components/common/Badge';
import { Car, Lock, Mail, ArrowRight, ShieldCheck, Sparkles } from 'lucide-react';

export default function Login() {
  const { login } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();

  const [email, setEmail] = useState('rahul.sharma@example.com');
  const [password, setPassword] = useState('password123');
  const [role, setRole] = useState('guest'); // guest, host, admin
  const [rememberMe, setRememberMe] = useState(true);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const res = await login(email, password, role);
    setLoading(false);

    if (!res.success) {
      addToast({
        title: 'Sign in failed',
        message: res.error || 'Unable to sign in. Please check your credentials.',
        type: 'error'
      });
      return;
    }

    addToast({
      title: `Welcome back, ${res.user?.name}!`,
      message: `Signed in successfully as ${role.toUpperCase()}.`,
      type: 'success'
    });

    if (role === 'admin') navigate('/admin');
    else if (role === 'host') navigate('/host');
    else navigate('/guest');
  };

  const handleQuickDemoFill = (targetRole) => {
    setRole(targetRole);
    if (targetRole === 'guest') {
      setEmail('rahul.sharma@example.com');
    } else if (targetRole === 'host') {
      setEmail('vikram.rao@example.com');
    } else if (targetRole === 'admin') {
      setEmail('admin@driveshare.in');
    }
  };

  return (
    <div className="min-h-[85vh] flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden bg-dark-900 border border-white/15 shadow-2xl">
        {/* Left Side: Cinematic Automotive Brand Column */}
        <div className="lg:col-span-5 relative hidden lg:flex flex-col justify-between p-8 bg-gradient-to-b from-dark-950 via-dark-900 to-dark-950 overflow-hidden">
          <div className="absolute inset-0 opacity-40">
            <img
              src="https://images.unsplash.com/photo-1614162692292-7ac56d7f7f1e?auto=format&fit=crop&w=1000&q=80"
              alt="Porsche 911"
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
            <Badge variant="cyan" size="sm">PREMIUM MOBILITY</Badge>
            <h3 className="text-xl font-bold text-white font-display">
              Your journey. Your car. Your choice.
            </h3>
            <p className="text-xs text-slate-300">
              Access India's premier collection of supercars, electric innovation, and luxury sedans.
            </p>
          </div>
        </div>

        {/* Right Side: Login Form */}
        <div className="lg:col-span-7 p-6 sm:p-10 flex flex-col justify-center space-y-6">
          <div>
            <h2 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
              Sign in to your account
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Don't have an account yet?{' '}
              <Link to="/register" className="text-cyan-400 font-bold hover:underline">
                Create one now
              </Link>
            </p>
          </div>

          {/* Quick Demo Pre-fill Pills */}
          <div className="p-3 rounded-xl bg-dark-950 border border-white/5 space-y-2">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
              1-Click Demo Login:
            </span>
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => handleQuickDemoFill('guest')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  role === 'guest' ? 'bg-cyan-500 text-dark-950 font-bold' : 'bg-dark-900 border border-white/10 text-slate-300'
                }`}
              >
                Guest (Rahul)
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoFill('host')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  role === 'host' ? 'bg-amber-500 text-dark-950 font-bold' : 'bg-dark-900 border border-white/10 text-slate-300'
                }`}
              >
                Host (Vikram)
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoFill('admin')}
                className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all ${
                  role === 'admin' ? 'bg-rose-500 text-white font-bold' : 'bg-dark-900 border border-white/10 text-slate-300'
                }`}
              >
                Admin (HQ)
              </button>
            </div>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                Email Address
              </label>
              <div className="relative">
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-dark-950 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <div className="flex justify-between items-center mb-1.5">
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  Password
                </label>
                <button
                  type="button"
                  onClick={async (e) => {
                    e.preventDefault();
                    if (!email) {
                      addToast({ title: 'Enter your email', message: 'Please enter your email address first.', type: 'warning' });
                      return;
                    }
                    try {
                      await resetPassword(email);
                      addToast({ title: 'Reset link sent', message: `Check ${email} for your password reset link.`, type: 'success' });
                    } catch (err) {
                      addToast({ title: 'Could not send reset', message: err.message, type: 'error' });
                    }
                  }}
                  className="text-[11px] text-cyan-400 hover:underline bg-transparent"
                >
                  Forgot password?
                </button>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="password"
                  required
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-dark-950 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div className="flex items-center">
              <label className="flex items-center gap-2 text-xs text-slate-300 cursor-pointer">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                  className="w-4 h-4 accent-cyan-400 rounded cursor-pointer"
                />
                <span>Remember me for 30 days</span>
              </label>
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={loading}
              className="w-full shadow-glow-cyan font-bold"
              icon={ArrowRight}
              iconPosition="right"
            >
              Sign In
            </Button>
          </form>

          {/* Social login placeholders */}
          <div className="pt-2">
            <div className="relative text-center pb-3">
              <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/10"></div></div>
              <span className="relative bg-dark-900 px-3 text-[11px] text-slate-500 uppercase tracking-wider">Or continue with</span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => handleQuickDemoFill('guest')}
                className="py-2.5 px-3 rounded-xl bg-dark-950 border border-white/10 hover:border-white/20 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors"
              >
                <span>Google</span>
              </button>
              <button
                type="button"
                onClick={() => handleQuickDemoFill('guest')}
                className="py-2.5 px-3 rounded-xl bg-dark-950 border border-white/10 hover:border-white/20 text-xs font-semibold text-white flex items-center justify-center gap-2 transition-colors"
              >
                <span>Apple</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

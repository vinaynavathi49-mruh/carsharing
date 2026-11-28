import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { resetPassword } from '../../services/authService';
import AuthField from '../../components/auth/AuthField';
import AuthButton from '../../components/auth/AuthButton';
import AuthSegmentTabs from '../../components/auth/AuthSegmentTabs';
import GoogleSignInButton from '../../components/auth/GoogleSignInButton';
import { Mail, Lock, ArrowRight, User, ShieldCheck, Crown } from 'lucide-react';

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

  const handleForgotPassword = async () => {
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
  };

  const roleOptions = [
    { value: 'guest', label: 'Guest', icon: User, onClick: () => handleQuickDemoFill('guest') },
    { value: 'host', label: 'Host', icon: ShieldCheck, onClick: () => handleQuickDemoFill('host') },
    { value: 'admin', label: 'Admin', icon: Crown, onClick: () => handleQuickDemoFill('admin') }
  ];

  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <header className="text-center">
        <span className="inline-block text-[10px] uppercase tracking-widest text-amber-500/80 border border-amber-500/20 rounded-full px-4 py-1.5 bg-amber-500/[0.04] mb-4">
          DriveShare • Access
        </span>
        <h1 className="display text-3xl text-white tracking-tight leading-tight">Sign In</h1>
        <p className="text-sm text-slate-400 mt-2">
          New to DriveShare?{' '}
          <Link to="/register" className="text-amber-400 font-bold hover:text-amber-300 transition-colors">
            Create an account
          </Link>
        </p>
      </header>

      {/* ── Continue with Google ── */}
      <GoogleSignInButton />

      {/* ── Divider ── */}
      <div className="flex items-center gap-3">
        <div className="h-px flex-1 bg-zinc-800" />
        <span className="kicker text-slate-500 text-[10px] uppercase tracking-[0.18em]">Or continue with email</span>
        <div className="h-px flex-1 bg-zinc-800" />
      </div>

      {/* ── Sign in form ── */}
      <form onSubmit={handleSubmit} className="space-y-5">
        <AuthField
          id="login-email"
          label="Email Address"
          icon={Mail}
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <AuthField
          id="login-password"
          label="Password"
          icon={Lock}
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          trailing={
            <button
              type="button"
              onClick={handleForgotPassword}
              className="text-[11px] font-semibold text-amber-400/90 hover:text-amber-300 bg-transparent transition-colors"
            >
              Forgot password?
            </button>
          }
        />

        <div className="flex items-center justify-between">
          <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 accent-amber-500 rounded cursor-pointer bg-zinc-900"
            />
            <span>Remember me for 30 days</span>
          </label>
        </div>

        <AuthButton type="submit" loading={loading} icon={ArrowRight} iconPosition="right">
          Sign In
        </AuthButton>
      </form>

      {/* ── 1-Click Demo Login ── */}
      <div className="p-3.5 rounded-xl bg-zinc-900/40 border border-zinc-800 space-y-2.5">
        <AuthSegmentTabs label="1-Click Demo Login" options={roleOptions} value={role} />
        <p className="text-[10px] text-slate-500 px-1">
          Pick a role to instantly sign in as a pre-seeded demo profile.
        </p>
      </div>
    </div>
  );
}
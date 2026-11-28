import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import AuthField from '../../components/auth/AuthField';
import AuthButton from '../../components/auth/AuthButton';
import AuthSegmentTabs from '../../components/auth/AuthSegmentTabs';
import GoogleSignInButton from '../../components/auth/GoogleSignInButton';
import { User, Mail, Phone, Lock, ArrowRight, KeyRound, Car, Banknote } from 'lucide-react';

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

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  const health = form.password.length >= 8
    ? 'text-emerald-400'
    : form.password.length > 0
    ? 'text-amber-400'
    : null;

  return (
    <div className="space-y-6">
      {/* ── Header ── */}
      <header className="text-center">
        <span className="inline-block text-[10px] uppercase tracking-widest text-amber-500/80 border border-amber-500/20 rounded-full px-4 py-1.5 bg-amber-500/[0.04] mb-4">
          DriveShare • Access
        </span>
        <h1 className="display text-3xl text-white tracking-tight leading-tight">Create Account</h1>
        <p className="text-sm text-slate-400 mt-2">
          Already have an account?{' '}
          <Link to="/login" className="text-amber-400 font-bold hover:text-amber-300 transition-colors">
            Sign in here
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

      {/* ── Guest vs Host segment toggle ── */}
      <AuthSegmentTabs
        label="I Want To"
        options={[
          { value: 'guest', label: 'Guest', icon: Car, onClick: () => setRole('guest') },
          { value: 'host', label: 'Host', icon: Banknote, onClick: () => setRole('host') }
        ]}
        value={role}
      />

      {/* ── Registration form ── */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <AuthField
          id="reg-name"
          label="Full Legal Name"
          icon={User}
          type="text"
          required
          autoComplete="name"
          placeholder="Rahul Sharma"
          value={form.name}
          onChange={set('name')}
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AuthField
            id="reg-email"
            label="Email"
            icon={Mail}
            type="email"
            required
            autoComplete="email"
            placeholder="rahul@example.com"
            value={form.email}
            onChange={set('email')}
          />
          <AuthField
            id="reg-phone"
            label="Mobile"
            icon={Phone}
            type="tel"
            required
            autoComplete="tel"
            placeholder="+91 98765 43210"
            value={form.phone}
            onChange={set('phone')}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <AuthField
            id="reg-password"
            label="Password"
            icon={Lock}
            type="password"
            required
            autoComplete="new-password"
            placeholder="••••••••"
            value={form.password}
            onChange={set('password')}
            trailing={health ? <span className={`text-[10px] font-semibold ${health}`}>8+ chars</span> : null}
          />
          <AuthField
            id="reg-confirm"
            label="Confirm Password"
            icon={KeyRound}
            type="password"
            required
            autoComplete="new-password"
            placeholder="••••••••"
            value={form.confirmPassword}
            onChange={set('confirmPassword')}
          />
        </div>

        <label className="flex items-center gap-2 text-xs text-slate-400 cursor-pointer select-none">
          <input
            type="checkbox"
            checked={agreeTerms}
            onChange={(e) => setAgreeTerms(e.target.checked)}
            className="w-4 h-4 accent-amber-500 rounded cursor-pointer bg-zinc-900"
          />
          <span>I agree to DriveShare Terms of Service & Privacy Policy</span>
        </label>

        <AuthButton type="submit" loading={loading} icon={ArrowRight} iconPosition="right">
          Create Account
        </AuthButton>
      </form>
    </div>
  );
}
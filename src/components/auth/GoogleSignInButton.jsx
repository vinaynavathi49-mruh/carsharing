import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';

function GoogleIcon() {
  return (
    <svg className="w-5 h-5" viewBox="0 0 24 24" aria-hidden>
      <path
        fill="#4285F4"
        d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z"
      />
      <path
        fill="#34A853"
        d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
      />
      <path
        fill="#FBBC05"
        d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18A10.96 10.96 0 0 0 1 12c0 1.77.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
      />
      <path
        fill="#EA4335"
        d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
      />
    </svg>
  );
}

export default function GoogleSignInButton() {
  const { loginWithGoogle } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);

  const handleClick = async () => {
    if (loading) return;
    setLoading(true);
    let res;
    try {
      res = await loginWithGoogle();
    } catch (e) {
      res = { success: false, error: e?.message || 'Google sign-in failed. Please try again.' };
    } finally {
      setLoading(false);
    }

    if (res.success) {
      addToast({
        title: 'Signed in with Google',
        message: `Welcome, ${res.user?.name || 'member'}!`,
        type: 'success'
      });
      navigate('/', { replace: true });
      return;
    }

    // User closing the Google chooser is not an error — stay quiet.
    if (res.code === 'popup-closed') return;

    addToast({
      title: 'Google Sign-In unavailable',
      message: res?.error || 'Google Sign-In is not configured yet in Supabase. Please use Email or Demo Login.',
      type: 'error'
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={loading}
      className="w-full bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 hover:border-zinc-700 text-white font-medium py-3 px-4 rounded-xl flex items-center justify-center gap-3 transition-all duration-200 cursor-pointer shadow-sm disabled:opacity-60 disabled:cursor-not-allowed"
    >
      {loading ? (
        <span className="w-4 h-4 rounded-full border-2 border-zinc-500 border-t-amber-500 animate-spin" />
      ) : (
        <GoogleIcon />
      )}
      <span>{loading ? 'Connecting…' : 'Continue with Google'}</span>
    </button>
  );
}
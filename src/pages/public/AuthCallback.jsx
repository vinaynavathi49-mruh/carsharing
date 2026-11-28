import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { supabase } from '../../lib/supabase';

/**
 * OAuth popup callback. Supabase drops the session into the URL hash for this
 * route; the supabase client (detectSessionInUrl) already persisted it, so we
 * notify the opener and close the popup. When opened directly (no opener),
 * bounce the user to the app home.
 */
export default function AuthCallback() {
  const navigate = useNavigate();

  useEffect(() => {
    let mounted = true;

    (async () => {
      const { data, error } = await supabase.auth.getSession();
      if (!mounted) return;

      if (window.opener) {
        window.opener.postMessage(
          data.session
            ? { type: 'driveShare:oauth-success' }
            : { type: 'driveShare:oauth-error', error: error?.message },
          window.location.origin
        );
        window.close();
        return;
      }

      navigate(data.session ? '/' : '/login', { replace: true });
    })();

    return () => {
      mounted = false;
    };
  }, [navigate]);

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center bg-[#0A0A0C] text-slate-100">
      <div
        aria-hidden
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none"
      />
      <div className="relative flex flex-col items-center gap-4">
        <span className="w-8 h-8 rounded-full border-2 border-amber-500/40 border-t-amber-500 animate-spin" />
        <span className="kicker text-slate-500 block text-[10px] uppercase tracking-widest">
          Completing sign-in…
        </span>
      </div>
    </div>
  );
}
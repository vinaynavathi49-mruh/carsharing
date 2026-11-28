import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { MOCK_USERS } from '../data/mockUsers';
import * as authService from '../services/authService';
import { isSupabaseConfigured, supabase } from '../lib/supabase';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // currentUser uses the same shape as the previous mock user object so the
  // entire existing UI keeps working unchanged.
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('driveshare_user');
    if (saved && !isSupabaseConfigured) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        console.error('Failed to parse saved user', e);
      }
    }
    // Default logged in as Guest (Rahul Sharma) for instant demo experience.
    return isSupabaseConfigured ? null : MOCK_USERS[0];
  });

  const [loading, setLoading] = useState(isSupabaseConfigured);

  // On mount: hydrate the profile from Supabase if configured.
  useEffect(() => {
    if (!isSupabaseConfigured) return;

    const hydrate = async () => {
      setLoading(true);
      try {
        const { user, profile } = await supabase.auth.getUser().then(async ({ data }) => {
          if (!data?.user) return { user: null, profile: null };
          const { data: profileData } = await supabase
            .from('profiles')
            .select('*')
            .eq('id', data.user.id)
            .maybeSingle();
          return {
            user: data.user,
            profile: profileData
              ? {
                  id: profileData.id,
                  name: profileData.full_name,
                  email: profileData.email,
                  phone: profileData.phone,
                  avatar: profileData.avatar_url,
                  role: profileData.role,
                  city: profileData.city,
                  bio: profileData.bio,
                  is_verified: profileData.is_verified
                }
              : null
          };
        });
        setCurrentUser(profile || null);
      } catch (e) {
        console.error('Failed to hydrate session', e);
      } finally {
        setLoading(false);
      }
    };

    hydrate();
  }, []);

  // Persist mock user for the non-Supabase demo path only.
  useEffect(() => {
    if (isSupabaseConfigured) {
      if (currentUser) {
        localStorage.setItem('driveshare_user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('driveshare_user');
      }
    } else if (currentUser) {
      localStorage.setItem('driveshare_user', JSON.stringify(currentUser));
    }
  }, [currentUser]);

  const login = useCallback(async (email, password, desiredRole = 'guest') => {
    if (isSupabaseConfigured) {
      try {
        const { user, profile } = await authService.signIn(email, password);
        setCurrentUser(profile || normalizeAuthUser(user));
        return { success: true, user: profile || normalizeAuthUser(user) };
      } catch (err) {
        return { success: false, error: err.message };
      }
    }

    // Legacy mock login (kept so the app runs without Supabase configured).
    const matched = MOCK_USERS.find(
      (u) => u.email.toLowerCase() === (email || '').toLowerCase() || u.role === desiredRole
    );
    if (matched) {
      setCurrentUser(matched);
      return { success: true, user: matched };
    }
    const newUser = {
      id: 'user-' + Date.now(),
      name: (email || 'Guest').split('@')[0].toUpperCase(),
      email,
      role: desiredRole,
      avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      phone: '+91 98765 00000',
      city: 'Bengaluru',
      joinedDate: 'Just now',
      verified: true,
      rating: 5.0,
      tripsCount: 0,
      savedCarIds: []
    };
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  }, []);

  const register = useCallback(async (data) => {
    if (isSupabaseConfigured) {
      try {
        const { user } = await authService.signUp({
          email: data.email,
          password: data.password,
          fullName: data.name,
          phone: data.phone,
          city: data.city,
          role: data.role || 'guest'
        });
        // Supabase may require email confirmation. Create a provisional local
        // profile to navigate the user into their portal; real profile is
        // created server-side by the handle_new_user trigger.
        const provisional = {
          id: user?.id,
          name: data.name || 'New Member',
          email: data.email,
          role: data.role || 'guest',
          phone: data.phone || '',
          city: data.city || 'Bengaluru',
          avatar: data.role === 'host'
            ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
            : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
          joinedDate: 'Just now',
          verified: true,
          rating: 5.0,
          tripsCount: 0,
          savedCarIds: []
        };
        setCurrentUser(provisional);
        return { success: true, user: provisional };
      } catch (err) {
        return { success: false, error: err.message };
      }
    }

    const newUser = {
      id: 'user-' + Date.now(),
      name: data.name || 'New Member',
      email: data.email,
      role: data.role || 'guest',
      phone: data.phone || '+91 98765 43210',
      city: data.city || 'Bengaluru',
      avatar: data.role === 'host'
        ? 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80'
        : 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
      joinedDate: 'August 2026',
      verified: true,
      rating: 5.0,
      tripsCount: 0,
      savedCarIds: [],
      ...(data.role === 'host'
        ? { isSuperhost: false, totalEarnings: 0, activeListings: 0, carIds: [] }
        : {})
    };
    setCurrentUser(newUser);
    return { success: true, user: newUser };
  }, []);

  const logout = useCallback(async () => {
    if (isSupabaseConfigured) {
      await authService.signOut();
      setCurrentUser(null);
      return;
    }
    setCurrentUser(null);
  }, []);

  /**
   * Google OAuth sign-in via Supabase popup flow.
   * Opens the official Google Account Chooser in a popup, waits for the
   * session to land in shared localStorage (storage event + polling), then
   * hydrates the user profile from the profiles table (falling back to the
   * Google identity metadata when the row isn't created yet).
   */
  const loginWithGoogle = useCallback(async () => {
    if (!isSupabaseConfigured) {
      return { success: false, error: 'Google sign-in is unavailable right now.' };
    }
    try {
      const url = await authService.getGoogleOAuthUrl();
      const width = 520;
      const height = 640;
      const left = Math.max(0, Math.round((window.screen.width - width) / 2));
      const top = Math.max(0, Math.round((window.screen.height - height) / 2));
      const popup = window.open(
        url,
        'driveShareGoogleAuth',
        `width=${width},height=${height},left=${left},top=${top}`
      );
      if (!popup) {
        return { success: false, error: 'Popup was blocked. Please allow popups for this site.' };
      }

      const session = await waitForGoogleSession();
      if (!session) {
        return { success: false, code: popup.closed ? 'popup-closed' : 'timeout' };
      }

      let user = normalizeOAuthUser(session.user);
      try {
        const { profile } = await authService.getCurrentProfile();
        user = profile || user;
      } catch (e) {
        console.error('Failed to fetch Google profile', e);
      }
      setCurrentUser(user);
      return { success: true, user };
    } catch (err) {
      return { success: false, error: err?.message || 'Google sign-in failed. Please try again.' };
    }
  }, []);

  // Demo switcher. Admin is NOT freely selectable via public registration;
  // this only flips between pre-seeded demo profiles (local/demo path).
  const switchRole = useCallback(
    (role) => {
      if (isSupabaseConfigured) {
        // In Supabase mode roles come from the authenticated profile; switching
        // only applies to the demo/mock profile. Keep guest/host locally; never
        // fabricate an admin session.
        if (role !== 'admin') {
          setCurrentUser((prev) => (prev ? { ...prev, role } : MOCK_USERS[0]));
        }
        return;
      }
      const target = MOCK_USERS.find((u) => u.role === role);
      if (target) {
        setCurrentUser(target);
      } else {
        setCurrentUser((prev) => (prev ? { ...prev, role } : MOCK_USERS[0]));
      }
    },
    []
  );

  const updateProfile = useCallback(
    async (updates) => {
      if (isSupabaseConfigured && currentUser?.id) {
        try {
          const updated = await authService.updateProfile(currentUser.id, {
            full_name: updates.name ?? updates.full_name,
            phone: updates.phone,
            city: updates.city,
            bio: updates.bio,
            avatar_url: updates.avatar ?? updates.avatar_url
          });
          setCurrentUser((prev) => (prev ? { ...prev, ...updated } : prev));
          return updated;
        } catch (err) {
          console.error('Profile update failed', err);
          return currentUser;
        }
      }
      setCurrentUser((prev) => (prev ? { ...prev, ...updates } : prev));
      return { ...currentUser, ...updates };
    },
    [currentUser]
  );

  const value = {
    currentUser,
    isAuthenticated: !!currentUser,
    userRole: currentUser?.role || 'guest',
    isGuest: currentUser?.role === 'guest',
    isHost: currentUser?.role === 'host',
    isAdmin: currentUser?.role === 'admin',
    loading,
    login,
    loginWithGoogle,
    register,
    logout,
    switchRole,
    updateProfile
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

function normalizeAuthUser(authUser) {
  if (!authUser) return null;
  return {
    id: authUser.id,
    name: authUser.email.split('@')[0],
    email: authUser.email,
    role: 'guest',
    avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    phone: '',
    city: 'Bengaluru',
    joinedDate: 'Just now',
    verified: false,
    savedCarIds: []
  };
}

function normalizeOAuthUser(authUser) {
  if (!authUser) return null;
  const meta = authUser.user_metadata || {};
  return {
    id: authUser.id,
    name: meta.full_name || meta.name || (authUser.email || '').split('@')[0] || 'Google Member',
    email: authUser.email,
    role: meta.role || 'guest',
    avatar:
      meta.avatar_url ||
      'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&w=300&q=80',
    phone: meta.phone || '',
    city: meta.city || 'Bengaluru',
    joinedDate: 'Just now',
    verified: true,
    rating: 5.0,
    tripsCount: 0,
    savedCarIds: []
  };
}

/**
 * Resolves once a Supabase session appears after a popup OAuth flow, or with
 * null after the popup flow ends without a session (user closed it / timeout).
 */
function waitForGoogleSession(timeoutMs = 120000) {
  return new Promise((resolve) => {
    let settled = false;
    const cleanup = () => {
      clearInterval(poll);
      clearTimeout(stale);
      window.removeEventListener('storage', onStorage);
    };
    const finish = (session) => {
      if (settled) return;
      settled = true;
      cleanup();
      resolve(session);
    };

    const onStorage = (e) => {
      if (e.key && e.key.includes('auth-token')) {
        supabase.auth.getSession().then(({ data }) => {
          if (data.session) finish(data.session);
        });
      }
    };
    const poll = setInterval(async () => {
      const { data } = await supabase.auth.getSession();
      if (data.session) finish(data.session);
    }, 900);
    const stale = setTimeout(() => finish(null), timeoutMs);

    window.addEventListener('storage', onStorage);
  });
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

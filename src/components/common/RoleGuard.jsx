import React from 'react';
import { Navigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { isSupabaseConfigured } from '../../lib/supabase';

/**
 * Role guard for the guest/host/admin portals.
 *
 * When Supabase (real auth) is configured, access is enforced: a user may only
 * enter a portal matching their authenticated profile role (admin may enter all).
 * When Supabase is NOT configured (demo mode), navigation stays free so the
 * existing demo role switcher keeps working for exploration.
 */
export default function RoleGuard({ allowedRoles = [], children }) {
  const { userRole, loading } = useAuth();
  const location = useLocation();

  if (!isSupabaseConfigured) {
    return children;
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-dark-950">
        <div className="text-sm text-slate-400 font-mono animate-pulse">Verifying access...</div>
      </div>
    );
  }

  const normalizedRole = userRole && userRole !== 'admin' ? userRole : userRole;
  const allowed = allowedRoles.includes(normalizedRole) || normalizedRole === 'admin';

  if (!allowed) {
    return <Navigate to="/login" replace state={{ from: location }} />;
  }

  return children;
}

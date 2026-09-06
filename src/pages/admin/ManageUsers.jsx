import React, { useState, useEffect } from 'react';
import { MOCK_USERS } from '../../data/mockUsers';
import * as adminService from '../../services/adminService';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { Users, Search, ShieldCheck, UserX, UserCheck, Shield } from 'lucide-react';

function mapProfilesToUsers(rows) {
  return (rows || []).map((p) => ({
    id: p.id,
    name: p.full_name || p.email,
    email: p.email,
    avatar: p.avatar_url,
    role: p.role,
    city: p.city || '—',
    verified: !!p.is_verified,
    rating: 5.0
  }));
}

export default function ManageUsers() {
  const { addToast } = useToast();
  const [usersList, setUsersList] = useState(MOCK_USERS);
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState('all');

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    let active = true;
    adminService.getAllProfiles()
      .then((rows) => { if (active) setUsersList(mapProfilesToUsers(rows)); })
      .catch(() => {});
    return () => { active = false; };
  }, []);

  const filtered = usersList.filter(u => {
    if (roleFilter !== 'all' && u.role !== roleFilter) return false;
    if (search) {
      const q = search.toLowerCase();
      return u.name.toLowerCase().includes(q) || u.email.toLowerCase().includes(q);
    }
    return true;
  });

  const toggleVerify = async (userId) => {
    const user = usersList.find(u => u.id === userId);
    const nextState = !user.verified;

    if (isSupabaseConfigured) {
      try {
        await supabase.from('profiles').update({ is_verified: nextState }).eq('id', userId);
      } catch (err) {
        addToast({ title: 'Could not update user', message: 'Try again later.', type: 'error' });
        return;
      }
    }

    setUsersList(prev => prev.map(u => {
      if (u.id === userId) {
        addToast({
          title: nextState ? 'User Verified' : 'Verification Suspended',
          message: `${u.name}'s verification status updated.`,
          type: nextState ? 'success' : 'warning'
        });
        return { ...u, verified: nextState };
      }
      return u;
    }));
  };

  return (
    <div className="space-y-8 max-w-6xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="rose" size="sm" className="mb-1.5">USER DIRECTORY</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Manage Registered Members
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Audit driver license credentials, Superhost approvals, and account access.
          </p>
        </div>
      </div>

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, email, or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-dark-900 border border-white/15 rounded-xl pl-10 pr-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
          />
        </div>

        <div className="flex gap-2">
          {['all', 'guest', 'host', 'admin'].map(r => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-4 py-2 rounded-xl text-xs font-bold capitalize transition-all ${
                roleFilter === r
                  ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                  : 'bg-dark-900 border border-white/10 text-slate-400 hover:text-white'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <div className="p-6 rounded-3xl bg-dark-900 border border-white/10 space-y-4">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 text-slate-400 font-mono uppercase tracking-wider">
                <th className="pb-3">User</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">City</th>
                <th className="pb-3">Status</th>
                <th className="pb-3">Rating</th>
                <th className="pb-3 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {filtered.map((u) => (
                <tr key={u.id} className="hover:bg-white/5 transition-colors">
                  <td className="py-3.5">
                    <div className="flex items-center gap-3">
                      <img
                        src={u.avatar}
                        alt={u.name}
                        className="w-8 h-8 rounded-lg object-cover border border-white/10"
                      />
                      <div>
                        <span className="font-bold text-white block">{u.name}</span>
                        <span className="text-[11px] text-slate-400 font-mono">{u.email}</span>
                      </div>
                    </div>
                  </td>
                  <td className="py-3.5 capitalize">
                    <Badge variant={u.role === 'admin' ? 'rose' : u.role === 'host' ? 'superhost' : 'cyan'} size="sm">
                      {u.role}
                    </Badge>
                  </td>
                  <td className="py-3.5 text-slate-300">{u.city}</td>
                  <td className="py-3.5">
                    <span className={`inline-flex items-center gap-1 font-semibold ${u.verified ? 'text-emerald-400' : 'text-rose-400'}`}>
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {u.verified ? 'Verified DL' : 'Pending'}
                    </span>
                  </td>
                  <td className="py-3.5 font-bold text-amber-400">{u.rating || 5.0} ★</td>
                  <td className="py-3.5 text-right">
                    <Button
                      variant={u.verified ? "ghost" : "primary"}
                      size="sm"
                      onClick={() => toggleVerify(u.id)}
                    >
                      {u.verified ? "Suspend" : "Approve DL"}
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

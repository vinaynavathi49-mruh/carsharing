import React, { useState, useEffect } from 'react';
import { MOCK_USERS } from '../../data/mockUsers';
import * as adminService from '../../services/adminService';
import { isSupabaseConfigured, supabase } from '../../lib/supabase';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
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
    <div className="space-y-8 sm:space-y-10 max-w-6xl mx-auto">
      {/* Page Header */}
      <SectionHeading
        kicker="User Directory"
        title="Manage Registered Members"
        description="Audit driver license credentials, Superhost approvals, and account access."
      />

      {/* Filter & Search Bar */}
      <div className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 relative">
          <Search className="w-4 h-4 text-slate-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, email, or city..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-dark-900/70 border border-white/[0.07] rounded-full pl-10 pr-4 py-2.5 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-cyan-500/40 focus:bg-dark-900 transition-colors"
          />
        </div>

        <div className="flex gap-2 flex-wrap">
          {['all', 'guest', 'host', 'admin'].map(r => (
            <button
              key={r}
              onClick={() => setRoleFilter(r)}
              className={`px-4 py-2 rounded-full text-xs font-bold capitalize tracking-wide transition-all ${
                roleFilter === r
                  ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                  : 'bg-dark-900/70 border border-white/[0.07] text-slate-400 hover:text-white hover:border-white/20'
              }`}
            >
              {r}
            </button>
          ))}
        </div>
      </div>

      {/* Users Table */}
      <Reveal y={18} duration={0.8}>
        <div className="glass-card rounded-2xl p-5 sm:p-6 space-y-4">
          <div className="flex items-center justify-between gap-4">
            <h3 className="display text-lg text-white tracking-tight flex items-center gap-2.5">
              <Users className="w-5 h-5 text-cyan-400" />
              Member Directory
            </h3>
            <Badge variant="cyan" size="sm" dot>{filtered.length} ROWS</Badge>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/10 text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500">
                  <th className="pb-3 pr-4 whitespace-nowrap">User</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Role</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">City</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Status</th>
                  <th className="pb-3 pr-4 whitespace-nowrap">Rating</th>
                  <th className="pb-3 text-right whitespace-nowrap">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.05]">
                {filtered.map((u) => (
                  <tr key={u.id} className="hover:bg-white/[0.03] transition-colors">
                    <td className="py-3.5 pr-4">
                      <div className="flex items-center gap-3">
                        <img
                          src={u.avatar}
                          alt={u.name}
                          className="w-9 h-9 rounded-xl object-cover border border-white/10"
                        />
                        <div>
                          <span className="font-bold text-white block">{u.name}</span>
                          <span className="text-[11px] text-slate-400 font-mono">{u.email}</span>
                        </div>
                      </div>
                    </td>
                    <td className="py-3.5 pr-4 capitalize">
                      <Badge variant={u.role === 'admin' ? 'rose' : u.role === 'host' ? 'superhost' : 'cyan'} size="sm">
                        {u.role}
                      </Badge>
                    </td>
                    <td className="py-3.5 pr-4 text-slate-300">{u.city}</td>
                    <td className="py-3.5 pr-4">
                      <span className={`inline-flex items-center gap-1 font-semibold ${u.verified ? 'text-emerald-400' : 'text-rose-400'}`}>
                        <ShieldCheck className="w-3.5 h-3.5" />
                        {u.verified ? 'Verified DL' : 'Pending'}
                      </span>
                    </td>
                    <td className="py-3.5 pr-4 font-bold text-amber-400">{u.rating || 5.0} ★</td>
                    <td className="py-3.5 text-right space-x-2">
                      <Button
                        variant={u.verified ? "ghost" : "success"}
                        size="sm"
                        className={u.verified ? "text-rose-400 hover:text-rose-300 hover:bg-rose-500/10" : ""}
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
      </Reveal>
    </div>
  );
}
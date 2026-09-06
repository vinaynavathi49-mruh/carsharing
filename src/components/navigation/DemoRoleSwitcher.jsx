import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';
import { UserCheck, Shield, KeyRound, Sparkles, ChevronUp, ChevronDown, Check } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { useToast } from '../../context/ToastContext';

export default function DemoRoleSwitcher() {
  const { userRole, switchRole, currentUser } = useAuth();
  const { addToast } = useToast();
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);

  const roles = [
    {
      id: 'guest',
      title: 'Guest Demo (Rahul)',
      subtitle: 'Book cars, wishlist & trips',
      icon: UserCheck,
      color: 'text-cyan-400',
      badgeBg: 'bg-cyan-500/20 text-cyan-300 border-cyan-500/30',
      redirect: '/guest'
    },
    {
      id: 'host',
      title: 'Host Demo (Vikram)',
      subtitle: 'Manage fleet, earn ₹, list car',
      icon: KeyRound,
      color: 'text-amber-400',
      badgeBg: 'bg-amber-500/20 text-amber-300 border-amber-500/30',
      redirect: '/host'
    },
    {
      id: 'admin',
      title: 'Admin HQ Demo',
      subtitle: 'Platform analytics & users',
      icon: Shield,
      color: 'text-rose-400',
      badgeBg: 'bg-rose-500/20 text-rose-300 border-rose-500/30',
      redirect: '/admin'
    }
  ];

  const handleRoleSelect = (roleObj) => {
    switchRole(roleObj.id);
    addToast({
      title: `Switched to ${roleObj.title}`,
      message: `Now viewing DriveShare as ${roleObj.id.toUpperCase()}`,
      type: 'info'
    });
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-16 sm:bottom-6 left-4 z-40">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 15, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 15, scale: 0.95 }}
            className="mb-3 w-72 rounded-2xl bg-dark-900 border border-white/15 p-3 shadow-2xl backdrop-blur-xl"
          >
            <div className="flex items-center justify-between pb-2 mb-2 border-b border-white/10 px-1">
              <span className="text-[11px] font-bold text-white uppercase tracking-wider flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
                Demo Role Switcher
              </span>
              <span className="text-[10px] text-slate-400 font-mono">1-Click Test</span>
            </div>

            <div className="space-y-1.5">
              {roles.map((r) => {
                const isSelected = userRole === r.id;
                const Icon = r.icon;
                return (
                  <button
                    key={r.id}
                    onClick={() => handleRoleSelect(r)}
                    className={`w-full flex items-start gap-2.5 p-2.5 rounded-xl border text-left transition-all ${
                      isSelected
                        ? 'bg-white/10 border-cyan-500/50 shadow-glow-cyan'
                        : 'border-white/5 hover:border-white/15 hover:bg-white/5'
                    }`}
                  >
                    <div className={`p-1.5 rounded-lg bg-dark-950/80 border border-white/10 shrink-0 ${r.color}`}>
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold text-white truncate">{r.title}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-cyan-400 shrink-0 ml-1" />}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5 leading-tight">{r.subtitle}</p>
                    </div>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Trigger Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-3.5 py-2 rounded-full bg-dark-900/90 border border-cyan-500/40 backdrop-blur-xl shadow-glow-cyan text-xs font-bold text-white hover:border-cyan-400 transition-all hover:scale-105"
      >
        <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
        <span className="capitalize">{userRole} View</span>
        {isOpen ? <ChevronDown className="w-3.5 h-3.5 text-slate-400" /> : <ChevronUp className="w-3.5 h-3.5 text-slate-400" />}
      </button>
    </div>
  );
}

import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useBookings } from '../../context/BookingContext';
import { isSupabaseConfigured } from '../../lib/supabase';
import { useMessages } from '../../hooks/useMessages';
import { Send, PhoneCall, MapPin, CheckCheck, Car, ShieldCheck, Image, Paperclip } from 'lucide-react';
import Badge from '../../components/common/Badge';

export default function GuestMessages() {
  const { currentUser } = useAuth();
  const { guestBookings } = useBookings();
  const { conversations: liveConversations, sendMessage } = useMessages(currentUser?.id);

  const [activeHostId, setActiveHostId] = useState('host-1');
  const [inputText, setInputText] = useState('');

  const [conversations, setConversations] = useState([
    {
      id: 'conv-1',
      hostId: 'host-1',
      hostName: 'Vikramaditya Rao',
      hostAvatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      carName: 'Porsche 911 Carrera S',
      bookingId: 'DS-BK-9824',
      status: 'Active Trip',
      unread: false,
      messages: [
        { id: 1, sender: 'host', text: 'Hi Rahul! Looking forward to hosting you for the 911 Carrera S this weekend.', time: '10:15 AM' },
        { id: 2, sender: 'guest', text: 'Hey Vikramaditya! Quick question: will the vehicle be pre-fueled with XP95?', time: '10:18 AM' },
        { id: 3, sender: 'host', text: 'Yes, 100% full tank XP95 high octane, sanitized and detailed at our Indiranagar hub.', time: '10:20 AM' },
        { id: 4, sender: 'guest', text: 'Awesome! I will arrive around 10:00 AM with my driving license and QR code.', time: '10:22 AM' },
        { id: 5, sender: 'host', text: 'Perfect! See you on Friday morning. Safe travels!', time: '10:25 AM' }
      ]
    },
    {
      id: 'conv-2',
      hostId: 'host-3',
      hostName: 'Ananya Kapoor',
      hostAvatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=300&q=80',
      carName: 'Audi RS e-tron GT',
      bookingId: 'DS-BK-8711',
      status: 'Completed Trip',
      unread: false,
      messages: [
        { id: 1, sender: 'host', text: 'Thank you for renting the RS e-tron GT, Rahul! Hope you enjoyed Aerocity!', time: 'Aug 12' },
        { id: 2, sender: 'guest', text: 'The instant torque was surreal! Left a 5-star review.', time: 'Aug 12' }
      ]
    }
  ]);

  // When Supabase is configured, use live conversations.
  useEffect(() => {
    if (isSupabaseConfigured && liveConversations && liveConversations.length) {
      setConversations(liveConversations);
      setActiveHostId((prev) => liveConversations.some((c) => c.hostId === prev) ? prev : liveConversations[0].hostId);
    }
  }, [liveConversations, isSupabaseConfigured]);

  const activeConv = conversations.find(c => c.hostId === activeHostId) || conversations[0];

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    const newMsg = {
      id: Date.now(),
      sender: 'guest',
      text: inputText,
      time: 'Just now'
    };

    setConversations(prev => prev.map(c => {
      if (c.hostId === activeHostId) {
        return { ...c, messages: [...c.messages, newMsg] };
      }
      return c;
    }));

    setInputText('');

    // Persist to Supabase when configured.
    if (isSupabaseConfigured) {
      const conv = conversations.find((c) => c.hostId === activeHostId);
      if (conv) {
        try {
          await sendMessage(conv.id, inputText);
        } catch (err) {
          console.error('Failed to send message', err);
        }
      }
    }

    // Simulate instant intelligent Host Reply (demo path only).
    if (!isSupabaseConfigured) {
      setTimeout(() => {
        const autoReply = {
          id: Date.now() + 1,
          sender: 'host',
          text: "Got it! Feel free to reach out anytime if you need directions or roadside support.",
          time: 'Just now'
        };
        setConversations(prev => prev.map(c => {
          if (c.hostId === activeHostId) {
            return { ...c, messages: [...c.messages, autoReply] };
          }
          return c;
        }));
      }, 1200);
    }
  };

  return (
    <div className="max-w-6xl mx-auto h-[calc(100vh-140px)] min-h-[550px] rounded-3xl bg-dark-900 border border-white/10 overflow-hidden shadow-2xl flex flex-col md:flex-row">
      {/* Left Conversations Sidebar */}
      <div className="w-full md:w-80 border-r border-white/10 bg-dark-950/60 flex flex-col shrink-0">
        <div className="p-5 border-b border-white/[0.08]">
          <span className="kicker text-cyan-400 block mb-1.5">Inbox</span>
          <h3 className="display text-lg text-white tracking-tight">
            Messages & Host Chats
          </h3>
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-white/5">
          {conversations.map((c) => {
            const isSelected = c.hostId === activeHostId;
            const lastMsg = c.messages[c.messages.length - 1];
            return (
              <button
                key={c.id}
                onClick={() => setActiveHostId(c.hostId)}
                className={`w-full p-4 flex items-start gap-3 text-left transition-all ${
                  isSelected ? 'bg-cyan-500/[0.08] border-l-2 border-cyan-400' : 'hover:bg-white/5 border-l-2 border-transparent'
                }`}
              >
                <img
                  src={c.hostAvatar}
                  alt={c.hostName}
                  className="w-10 h-10 rounded-xl object-cover border border-white/10 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between">
                    <h4 className="text-xs font-bold text-white truncate">{c.hostName}</h4>
                    <span className="text-[10px] text-slate-400">{lastMsg?.time}</span>
                  </div>
                  <span className="kicker text-cyan-400 truncate block">
                    {c.carName}
                  </span>
                  <p className="text-[11px] text-slate-400 truncate mt-0.5">
                    {lastMsg?.text}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Right Chat Window */}
      <div className="flex-1 flex flex-col bg-dark-900 justify-between">
        {/* Chat Topbar */}
        <div className="p-4 border-b border-white/10 flex items-center justify-between bg-dark-950/40">
          <div className="flex items-center gap-3">
            <img
              src={activeConv.hostAvatar}
              alt={activeConv.hostName}
              className="w-9 h-9 rounded-xl object-cover border border-cyan-500/40"
            />
            <div>
              <div className="flex items-center gap-2">
                <h4 className="text-xs font-bold text-white">{activeConv.hostName}</h4>
                <Badge variant="superhost" size="sm">HOST</Badge>
              </div>
              <span className="text-[10px] text-slate-400 flex items-center gap-1">
                <Car className="w-3 h-3 text-cyan-400" />
                {activeConv.carName} • #{activeConv.bookingId}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => alert(`Calling host ${activeConv.hostName} at +91 99887 76655`)}
              className="p-2 rounded-xl bg-dark-900 border border-white/10 text-emerald-400 hover:bg-emerald-500/10 text-xs font-semibold flex items-center gap-1"
            >
              <PhoneCall className="w-4 h-4" />
              <span className="hidden sm:inline">Call Host</span>
            </button>
          </div>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-4">
          <div className="text-center">
            <span className="text-[10px] font-mono text-slate-400 bg-dark-950/70 px-3 py-1.5 rounded-full border border-white/[0.07]">
              Trip #{activeConv.bookingId} • End-to-End Encrypted DriveShare Chat
            </span>
          </div>

          {activeConv.messages.map((m) => {
            const isGuest = m.sender === 'guest';
            return (
              <div
                key={m.id}
                className={`flex flex-col ${isGuest ? 'items-end' : 'items-start'}`}
              >
                <div
                  className={`max-w-md p-3.5 rounded-2xl text-xs leading-relaxed ${
                    isGuest
                      ? 'bg-gradient-to-r from-cyan-600 to-cyan-500 text-dark-950 font-medium rounded-br-none shadow-glow-cyan'
                      : 'bg-dark-950 border border-white/10 text-slate-100 rounded-bl-none shadow-lg'
                  }`}
                >
                  {m.text}
                </div>
                <span className="text-[9px] text-slate-500 mt-1 px-1 flex items-center gap-1">
                  {m.time} {isGuest && <CheckCheck className="w-3 h-3 text-cyan-400" />}
                </span>
              </div>
            );
          })}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-white/10 bg-dark-950/60 flex items-center gap-3">
          <input
            type="text"
            placeholder={`Message ${activeConv.hostName}...`}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            className="flex-1 bg-dark-900 border border-white/15 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
          />
          <button
            type="submit"
            className="p-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-dark-950 font-bold transition-all shadow-glow-cyan"
            aria-label="Send message"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}

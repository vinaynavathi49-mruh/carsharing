import React, { useState } from 'react';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { useToast } from '../../context/ToastContext';
import { PhoneCall, Mail, MapPin, Send, MessageSquare, ShieldCheck, Clock } from 'lucide-react';

export default function Contact() {
  const { addToast } = useToast();
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      addToast({
        title: 'Message Sent!',
        message: 'Our Concierge support team will get back to you within 2 business hours.',
        type: 'success'
      });
      setForm({ name: '', email: '', subject: '', message: '' });
    }, 1000);
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-16">
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <Badge variant="cyan" size="sm">CONTACT & CONCIERGE</Badge>
        <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight font-display">
          We're here to help 24/7.
        </h1>
        <p className="text-sm text-slate-300">
          Have questions about a reservation, hosting your fleet, or roadside assistance? Get in touch with our team.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
        {/* Contact Info Cards */}
        <div className="lg:col-span-5 space-y-6">
          <div className="p-6 rounded-2xl bg-dark-900/80 border border-white/10 space-y-4">
            <h3 className="text-base font-bold text-white uppercase tracking-wider">
              Concierge Hotlines
            </h3>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                <PhoneCall className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block">24/7 Roadside & Booking</span>
                <strong className="text-sm text-white font-mono">+91 80 4000 8888</strong>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Mail className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Email Support</span>
                <strong className="text-sm text-white">concierge@driveshare.in</strong>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <span className="text-xs text-slate-400 block">Headquarters</span>
                <strong className="text-sm text-white">DriveShare Tower, 100ft Road, Indiranagar, Bengaluru 560038</strong>
              </div>
            </div>
          </div>

          <div className="p-6 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-200 text-xs space-y-2">
            <span className="font-bold flex items-center gap-1.5 text-cyan-300">
              <Clock className="w-4 h-4" /> Average Response Time
            </span>
            <p className="text-slate-300">
              Live in-app chat is responded to within <strong>3 minutes</strong>. Email inquiries answered within <strong>2 hours</strong>.
            </p>
          </div>
        </div>

        {/* Contact Form */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-3xl bg-dark-900 border border-white/15 shadow-2xl">
          <h3 className="text-lg font-bold text-white mb-6">Send Us a Message</h3>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Your Full Name
                </label>
                <input
                  type="text"
                  required
                  placeholder="Rahul Sharma"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                  Email Address
                </label>
                <input
                  type="email"
                  required
                  placeholder="rahul@example.com"
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
                />
              </div>
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                Topic / Subject
              </label>
              <input
                type="text"
                required
                placeholder="Booking Inquiry / Host Onboarding / Partnership"
                value={form.subject}
                onChange={(e) => setForm({ ...form, subject: e.target.value })}
                className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <div>
              <label className="text-xs font-bold text-slate-300 uppercase tracking-wider block mb-1.5">
                Your Message
              </label>
              <textarea
                rows={4}
                required
                placeholder="How can our concierge team assist you today?"
                value={form.message}
                onChange={(e) => setForm({ ...form, message: e.target.value })}
                className="w-full bg-dark-950 border border-white/15 rounded-xl px-3.5 py-2.5 text-xs text-white focus:outline-none focus:border-cyan-400"
              />
            </div>

            <Button
              type="submit"
              variant="primary"
              size="lg"
              loading={isSubmitting}
              className="w-full shadow-glow-cyan font-bold"
              icon={Send}
            >
              Send Message
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}

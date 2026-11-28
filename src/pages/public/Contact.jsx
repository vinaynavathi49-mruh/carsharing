import React, { useState } from 'react';
import { Kicker } from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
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
    <div className="pb-20 sm:pb-28 bg-noise">
      {/* Hero */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 pt-16 sm:pt-24">
        <div className="text-center max-w-2xl mx-auto space-y-6">
          <Reveal>
            <Badge variant="cyan" size="sm">CONTACT & CONCIERGE</Badge>
            <h1 className="display text-4xl sm:text-5xl lg:text-6xl text-white tracking-tight leading-[1.03] mt-6">
              We're here to help{' '}
              <span className="gradient-text-accent">24/7.</span>
            </h1>
            <p className="text-sm sm:text-base text-slate-400 leading-relaxed mt-6">
              Have questions about a reservation, hosting your fleet, or roadside assistance? Get in touch with our team.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Contact Info + Form */}
      <section className="max-w-7xl mx-auto px-5 sm:px-8 mt-16 sm:mt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal>
              <div className="rounded-2xl glass-card p-7 sm:p-8">
                <div className="flex items-center justify-between pb-5 border-b border-white/[0.07]">
                  <h3 className="kicker text-slate-300">Concierge Hotlines</h3>
                  <Badge variant="cyan" size="sm" dot>24/7</Badge>
                </div>

                <div className="space-y-5 pt-6">
                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 shrink-0">
                      <PhoneCall className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 block">24/7 Roadside & Booking</span>
                      <strong className="text-sm text-white font-mono mt-1 block">+91 80 4000 8888</strong>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-emerald-500/10 text-emerald-400 border border-emerald-500/25 shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 block">Email Support</span>
                      <strong className="text-sm text-white mt-1 block">concierge@driveshare.in</strong>
                    </div>
                  </div>

                  <div className="flex items-start gap-4">
                    <div className="p-2.5 rounded-xl bg-indigo-500/10 text-indigo-400 border border-indigo-500/25 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-500 block">Headquarters</span>
                      <strong className="text-sm text-white mt-1 block">DriveShare Tower, 100ft Road, Indiranagar, Bengaluru 560038</strong>
                    </div>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delay={0.1}>
              <div className="rounded-2xl p-7 sm:p-8 border border-cyan-500/25 bg-cyan-500/[0.06]">
                <div className="flex items-center gap-3 pb-5 border-b border-cyan-500/15">
                  <span className="p-2.5 rounded-xl bg-cyan-500/10 text-cyan-400 border border-cyan-500/25 shrink-0">
                    <Clock className="w-5 h-5" />
                  </span>
                  <div>
                    <span className="kicker text-cyan-300 block">Average Response Time</span>
                    <span className="text-xs text-slate-400 mt-0.5 block">Live chat vs. email</span>
                  </div>
                </div>
                <div className="space-y-4 mt-5">
                  <div className="flex items-start gap-3">
                    <MessageSquare className="w-4 h-4 text-cyan-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Live in-app chat is responded to within <strong className="text-white">3 minutes</strong>.
                    </p>
                  </div>
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <p className="text-sm text-slate-300 leading-relaxed">
                      Email inquiries are answered within <strong className="text-white">2 hours</strong>.
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2.5 mt-5 text-xs text-slate-400">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Every conversation is handled by a verified DriveShare concierge.</span>
                </div>
              </div>
            </Reveal>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <Reveal delay={0.05}>
              <div className="rounded-3xl glass-panel p-6 sm:p-10 border border-white/10">
                <div className="mb-8">
                  <Kicker className="text-cyan-400 block mb-3">Write to Us</Kicker>
                  <h3 className="display text-2xl sm:text-3xl text-white">Send Us a Message</h3>
                </div>

                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 block mb-2">
                        Your Full Name
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Rahul Sharma"
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        className="w-full bg-dark-950/70 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                      />
                    </div>

                    <div>
                      <label className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 block mb-2">
                        Email Address
                      </label>
                      <input
                        type="email"
                        required
                        placeholder="rahul@example.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full bg-dark-950/70 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 block mb-2">
                      Topic / Subject
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="Booking Inquiry / Host Onboarding / Partnership"
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full bg-dark-950/70 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                    />
                  </div>

                  <div>
                    <label className="text-[10px] font-bold uppercase tracking-[0.16em] text-slate-400 block mb-2">
                      Your Message
                    </label>
                    <textarea
                      rows={4}
                      required
                      placeholder="How can our concierge team assist you today?"
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      className="w-full bg-dark-950/70 border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-400/70 focus:ring-1 focus:ring-cyan-500/30 transition-all"
                    />
                  </div>

                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    loading={isSubmitting}
                    className="w-full font-bold"
                    icon={Send}
                  >
                    Send Message
                  </Button>
                </form>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
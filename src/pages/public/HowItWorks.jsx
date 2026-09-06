import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import {
  Compass,
  CalendarCheck,
  KeyRound,
  ShieldCheck,
  Sparkles,
  TrendingUp,
  DollarSign,
  UserCheck,
  ChevronDown,
  ChevronUp,
  ArrowRight,
  Zap,
  Car
} from 'lucide-react';

export default function HowItWorks() {
  const [activeTab, setActiveTab] = useState('guest'); // guest, host
  const [openFaq, setOpenFaq] = useState(null);

  const guestSteps = [
    {
      num: '01',
      title: 'Find Your Dream Vehicle',
      desc: 'Browse our curated fleet of luxury supercars, electric sedans, and off-road SUVs across Indian cities with transparent daily pricing.',
      icon: Compass
    },
    {
      num: '02',
      title: 'Seamless Digital Reservation',
      desc: 'Pick your trip dates, select custom doorstep delivery or hub pickup, and choose your preferred insurance protection tier.',
      icon: CalendarCheck
    },
    {
      num: '03',
      title: 'Scan QR & Hit the Road',
      desc: 'Meet your verified Superhost, inspect the car with our guided checklist, scan your digital boarding QR ticket, and enjoy your journey.',
      icon: KeyRound
    },
    {
      num: '04',
      title: 'Effortless Return & Release',
      desc: 'Return the car at agreed hub. Your security deposit hold is automatically released within 2 hours after return inspection.',
      icon: ShieldCheck
    }
  ];

  const hostSteps = [
    {
      num: '01',
      title: 'List Your Car in 5 Minutes',
      desc: 'Enter vehicle details, upload high-res photos, set custom daily rental rates and security deposit limits.',
      icon: Car
    },
    {
      num: '02',
      title: 'Control Your Calendar',
      desc: 'Accept or decline reservation requests with full visibility into the guest profile, ratings, and verified driving credentials.',
      icon: UserCheck
    },
    {
      num: '03',
      title: 'Hand Over with Peace of Mind',
      desc: 'Every trip is backed by ₹50 Lakh comprehensive insurance and 24/7 roadside assistance, so your car is always protected.',
      icon: ShieldCheck
    },
    {
      num: '04',
      title: 'Get Paid Direct to Bank',
      desc: 'Receive automatic weekly direct bank transfers with transparent revenue tracking and detailed earnings statements.',
      icon: DollarSign
    }
  ];

  const faqs = [
    {
      q: "What are the age and license requirements to rent a car?",
      a: "Guests must be at least 21 years old (25 for high-performance supercars) and hold a valid permanent Indian Driving License or International Driving Permit."
    },
    {
      q: "How does the ₹50 Lakh Insurance Policy work?",
      a: "All active DriveShare trips include comprehensive accidental, collision, and third-party liability coverage backed by leading Indian insurers. You can choose Standard protection or Premium Zero-Deductible protection."
    },
    {
      q: "When and how are host earnings paid out?",
      a: "Host earnings are transferred directly to your registered bank account every Tuesday for all trips completed during the preceding week."
    },
    {
      q: "Can I cancel a booking if my plans change?",
      a: "Yes! Bookings can be cancelled for a 100% full refund up to 24 hours before your scheduled trip start time."
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 space-y-20">
      {/* Header */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <Badge variant="cyan" size="sm">HOW DRIVESHARE WORKS</Badge>
        <h1 className="text-4xl sm:text-5xl font-black text-white tracking-tight font-display">
          Premium Car Sharing, Made Simple.
        </h1>
        <p className="text-base text-slate-300">
          Whether you want to drive extraordinary vehicles or earn substantial revenue from your parked car, DriveShare makes mobility effortless.
        </p>

        {/* Tab Switcher */}
        <div className="inline-flex p-1.5 rounded-2xl bg-dark-900 border border-white/10 mt-6">
          <button
            onClick={() => setActiveTab('guest')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'guest'
                ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            For Guests (Renting)
          </button>
          <button
            onClick={() => setActiveTab('host')}
            className={`px-6 py-2.5 rounded-xl text-xs font-bold transition-all ${
              activeTab === 'host'
                ? 'bg-cyan-500 text-dark-950 shadow-glow-cyan'
                : 'text-slate-400 hover:text-white'
            }`}
          >
            For Car Owners (Hosts)
          </button>
        </div>
      </div>

      {/* Steps Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {(activeTab === 'guest' ? guestSteps : hostSteps).map((step) => {
          const Icon = step.icon;
          return (
            <div
              key={step.num}
              className="p-6 rounded-2xl bg-dark-900/70 border border-white/10 backdrop-blur-xl relative group hover:border-cyan-500/40 hover:-translate-y-1 transition-all duration-300"
            >
              <span className="text-3xl font-black text-cyan-400/20 font-mono absolute top-4 right-4">
                {step.num}
              </span>
              <div className="w-12 h-12 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                <Icon className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2 font-display">{step.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{step.desc}</p>
            </div>
          );
        })}
      </div>

      {/* Trust & Guarantee Banner */}
      <div className="rounded-3xl bg-gradient-to-r from-dark-900 via-dark-850 to-dark-900 border border-white/10 p-8 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="space-y-2">
          <Badge variant="emerald" size="sm">CONFIDENCE GUARANTEED</Badge>
          <h3 className="text-2xl font-bold text-white font-display">
            Ready to experience the future of car sharing?
          </h3>
          <p className="text-xs text-slate-400 max-w-lg">
            Join over 25,000+ drivers and car enthusiasts experiencing curated mobility across India.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <Link to="/explore">
            <Button variant="primary" size="md" icon={Compass}>
              Explore Fleet
            </Button>
          </Link>
          <Link to="/become-host">
            <Button variant="secondary" size="md" icon={KeyRound}>
              Become a Host
            </Button>
          </Link>
        </div>
      </div>

      {/* FAQ Section */}
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="text-center space-y-2">
          <Badge variant="cyan" size="sm">FAQ</Badge>
          <h2 className="text-2xl sm:text-3xl font-black text-white font-display">
            Frequently Asked Questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="rounded-xl bg-dark-900/60 border border-white/10 overflow-hidden transition-colors"
              >
                <button
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="w-full p-4 text-left flex items-center justify-between text-sm font-bold text-white hover:text-cyan-300 transition-colors"
                >
                  <span>{faq.q}</span>
                  {isOpen ? <ChevronUp className="w-4 h-4 text-cyan-400" /> : <ChevronDown className="w-4 h-4 text-slate-400" />}
                </button>
                {isOpen && (
                  <div className="px-4 pb-4 text-xs text-slate-300 leading-relaxed border-t border-white/5 pt-2">
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

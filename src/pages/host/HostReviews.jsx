import React, { useState } from 'react';
import { MOCK_REVIEWS } from '../../data/mockReviews';
import Rating from '../../components/common/Rating';
import Button from '../../components/common/Button';
import SectionHeading from '../../components/common/SectionHeading';
import Reveal from '../../components/motion/Reveal';
import { Star, Award, Send } from 'lucide-react';
import { useToast } from '../../context/ToastContext';

export default function HostReviews() {
  const { addToast } = useToast();
  const [reviews, setReviews] = useState(MOCK_REVIEWS);
  const [replyInput, setReplyInput] = useState({});

  const handleReplySubmit = (revId) => {
    if (!replyInput[revId]?.trim()) return;
    addToast({
      title: 'Host Response Published',
      message: 'Your reply has been added to this verified review.',
      type: 'success'
    });
    setReplyInput(prev => ({ ...prev, [revId]: '' }));
  };

  return (
    <div className="space-y-10 max-w-5xl mx-auto pb-16">
      <SectionHeading
        kicker="Reputation & Reviews"
        title="Guest Reviews & Feedback"
        description="Average Score: 4.98 ★ from 142 completed trips across your fleet."
      />

      <Reveal>
        <div className="relative overflow-hidden rounded-3xl glass-card p-7 sm:p-8 shadow-card">
          <span className="display absolute -top-3 right-5 text-6xl font-black text-white/[0.04] select-none pointer-events-none">5</span>

          <div className="flex flex-wrap items-center gap-6 sm:gap-10">
            <div>
              <span className="flex items-center gap-1.5 kicker text-cyan-400 mb-2">
                <Star className="w-3.5 h-3.5 fill-cyan-400" />
                Average Score
              </span>
              <div className="flex items-baseline gap-2">
                <span className="display text-4xl sm:text-5xl text-white tracking-tight">4.98</span>
                <Star className="w-5 h-5 text-amber-400 fill-amber-400 mb-1" />
              </div>
            </div>

            <div className="h-12 w-px bg-white/10 hidden sm:block" />

            <div>
              <span className="kicker text-slate-500 block mb-2">Verified Feedback</span>
              <span className="display text-3xl sm:text-4xl text-white tracking-tight">142</span>
              <span className="text-xs text-slate-400 ml-2">completed trips</span>
            </div>

            <div className="h-12 w-px bg-white/10 hidden sm:block" />

            <div className="flex items-center gap-3">
              <span className="w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-500/10 border border-amber-500/30 text-amber-400 flex items-center justify-center">
                <Award className="w-5 h-5" />
              </span>
              <div>
                <span className="kicker text-slate-500 block mb-1">Superhost</span>
                <span className="display text-base text-white">Top-rated host</span>
              </div>
            </div>
          </div>
        </div>
      </Reveal>

      <div className="space-y-5">
        {reviews.map((r, i) => (
          <Reveal key={r.id} delay={i * 0.06}>
            <div className="p-6 rounded-2xl glass-card glass-card-hover space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <img
                    src={r.authorAvatar}
                    alt={r.authorName}
                    className="w-11 h-11 rounded-full object-cover border border-white/10"
                  />
                  <div>
                    <h4 className="display text-base text-white">{r.authorName}</h4>
                    <span className="kicker text-slate-500 block mt-0.5">{r.date} · {r.tripType}</span>
                  </div>
                </div>
                <Rating rating={r.rating} size="sm" />
              </div>

              <p className="text-sm text-slate-200 leading-relaxed bg-dark-950/60 p-4 rounded-xl border border-white/[0.07]">
                "{r.comment}"
              </p>

              <div className="flex flex-col sm:flex-row gap-2 pt-1">
                <input
                  type="text"
                  placeholder="Write a public host response..."
                  value={replyInput[r.id] || ''}
                  onChange={(e) => setReplyInput({ ...replyInput, [r.id]: e.target.value })}
                  className="flex-1 bg-dark-950/60 border border-white/[0.1] rounded-xl px-3.5 py-2 text-xs text-white placeholder:text-slate-600 focus:outline-none focus:border-cyan-500/50 transition-colors"
                />
                <Button
                  variant="outline"
                  size="sm"
                  icon={Send}
                  onClick={() => handleReplySubmit(r.id)}
                >
                  Reply
                </Button>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
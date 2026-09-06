import React, { useState } from 'react';
import { MOCK_REVIEWS } from '../../data/mockReviews';
import Rating from '../../components/common/Rating';
import Badge from '../../components/common/Badge';
import Button from '../../components/common/Button';
import { Star, MessageSquare, Award, ThumbsUp, Send } from 'lucide-react';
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
    <div className="space-y-8 max-w-5xl mx-auto">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <Badge variant="superhost" size="sm" className="mb-1.5">REPUTATION & REVIEWS</Badge>
          <h1 className="text-2xl sm:text-3xl font-black text-white font-display tracking-tight">
            Guest Reviews & Feedback
          </h1>
          <p className="text-xs sm:text-sm text-slate-300">
            Average Score: 4.98 ★ from 142 completed trips across your fleet.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {reviews.map((r) => (
          <div key={r.id} className="p-6 rounded-2xl bg-dark-900 border border-white/10 space-y-3">
            <div className="flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <img
                  src={r.authorAvatar}
                  alt={r.authorName}
                  className="w-10 h-10 rounded-full object-cover border border-white/10"
                />
                <div>
                  <h4 className="text-sm font-bold text-white">{r.authorName}</h4>
                  <span className="text-[11px] text-slate-400">{r.date} • {r.tripType}</span>
                </div>
              </div>
              <Rating rating={r.rating} size="sm" />
            </div>

            <p className="text-xs text-slate-200 leading-relaxed bg-dark-950/60 p-3.5 rounded-xl border border-white/5">
              "{r.comment}"
            </p>

            <div className="pt-2 flex gap-2">
              <input
                type="text"
                placeholder="Write a public host response..."
                value={replyInput[r.id] || ''}
                onChange={(e) => setReplyInput({ ...replyInput, [r.id]: e.target.value })}
                className="flex-1 bg-dark-950 border border-white/10 rounded-xl px-3.5 py-2 text-xs text-white focus:outline-none focus:border-cyan-400"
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
        ))}
      </div>
    </div>
  );
}

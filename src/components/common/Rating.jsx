import React from 'react';
import { Star } from 'lucide-react';

export default function Rating({
  rating = 5.0,
  reviewsCount,
  showCount = true,
  size = 'md', // sm, md, lg
  className = ''
}) {
  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5'
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base font-bold'
  };

  return (
    <div className={`inline-flex items-center gap-1.5 ${className}`}>
      <Star className={`${iconSizes[size]} text-amber-400 fill-amber-400 shrink-0`} />
      <span className={`font-semibold text-white ${textSizes[size]}`}>
        {Number(rating).toFixed(1)}
      </span>
      {showCount && reviewsCount !== undefined && (
        <span className="text-xs text-slate-400 font-normal">
          ({reviewsCount})
        </span>
      )}
    </div>
  );
}

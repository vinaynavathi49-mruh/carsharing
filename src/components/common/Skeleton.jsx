import React from 'react';

export default function Skeleton({ className = '', variant = 'rect' }) {
  const variantClasses = {
    rect: 'rounded-xl',
    circle: 'rounded-full',
    text: 'rounded-md h-4 w-3/4'
  };

  return (
    <div
      className={`animate-pulse bg-white/5 border border-white/5 ${variantClasses[variant]} ${className}`}
    />
  );
}

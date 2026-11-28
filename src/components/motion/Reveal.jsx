import React from 'react';
import { motion } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Reveal — drops in a scroll-triggered, cinematic reveal while honoring
 * prefers-reduced-motion (elements render static when reduced motion is set).
 */
export default function Reveal({
  children,
  as = 'div',
  delay = 0,
  duration = 0.9,
  y = 28,
  x = 0,
  scale = 1,
  once = true,
  className = '',
  ...props
}) {
  const reduced = useReducedMotion();
  const Tag = motion[as] || motion.div;

  if (reduced) {
    const Plain = as;
    return <Plain className={className} {...props}>{children}</Plain>;
  }

  return (
    <Tag
      initial={{ opacity: 0, y, x, scale }}
      whileInView={{ opacity: 1, y: 0, x: 0, scale: 1 }}
      viewport={{ once, margin: '-80px' }}
      transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      className={className}
      {...props}
    >
      {children}
    </Tag>
  );
}

/**
 * MaskReveal — editorial line reveal: a masked line slides up to reveal text.
 * Respects prefers-reduced-motion by showing text statically.
 */
export function MaskReveal({
  children,
  delay = 0,
  duration = 1.1,
  className = '',
  as = 'div',
}) {
  const reduced = useReducedMotion();
  const Plain = as;

  if (reduced) {
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <span className={`block overflow-hidden ${className}`}>
      <motion.span
        className="block will-change-transform"
        initial={{ y: '110%' }}
        whileInView={{ y: 0 }}
        viewport={{ once: true, margin: '-60px' }}
        transition={{ duration, delay, ease: [0.16, 1, 0.3, 1] }}
      >
        {children}
      </motion.span>
    </span>
  );
}
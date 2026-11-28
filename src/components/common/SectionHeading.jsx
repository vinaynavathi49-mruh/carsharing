import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import Reveal from '../motion/Reveal';

/**
 * Kicker — small editorial eyebrow label (mono, uppercase, letterspaced).
 */
export function Kicker({ children, className = '', tone = 'text-cyan-400' }) {
  return (
    <span className={`kicker ${tone} ${className}`}>{children}</span>
  );
}

/**
 * SectionHeading — editorial section header with kicker, display title and
 * an optional right-aligned link/action. Consistent across every page.
 */
export default function SectionHeading({
  kicker,
  kickerTone,
  title,
  titleAccent,
  description,
  linkLabel,
  linkTo,
  onLinkClick,
  align = 'start', // start | center | between
  className = '',
}) {
  const headingRow =
    align === 'center' ? (
      <div className="text-center max-w-2xl mx-auto">
        {kicker && <Kicker className="mb-3">{kicker}</Kicker>}
        <h2 className="display text-3xl sm:text-4xl lg:text-5xl text-neutral-900 dark:text-white tracking-tight leading-[1.05]">
          {title}
          {titleAccent && (
            <>
              {' '}
              <span className="gradient-text-accent">{titleAccent}</span>
            </>
          )}
        </h2>
        {description && (
          <p className="text-sm text-neutral-600 dark:text-slate-400 mt-4 leading-relaxed">{description}</p>
        )}
      </div>
    ) : (
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 sm:gap-8">
        <div className="max-w-xl">
          {kicker && <Kicker className="mb-3 block">{kicker}</Kicker>}
          <h2 className="display text-3xl sm:text-4xl lg:text-5xl text-neutral-900 dark:text-white tracking-tight leading-[1.05]">
            {title}
            {titleAccent && (
              <>
                {' '}
                <span className="gradient-text-accent">{titleAccent}</span>
              </>
            )}
          </h2>
          {description && (
            <p className="text-sm text-neutral-600 dark:text-slate-400 mt-4 leading-relaxed">{description}</p>
          )}
        </div>
        {linkLabel && (
          linkTo ? (
            <Link
              to={linkTo}
              onClick={onLinkClick}
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 dark:text-slate-300 hover:text-cyan-400 transition-colors tracking-wide uppercase shrink-0 border-b border-neutral-300 dark:border-white/15 hover:border-cyan-400/50 pb-1"
            >
              {linkLabel}
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </Link>
          ) : (
            <button
              onClick={onLinkClick}
              className="group inline-flex items-center gap-1.5 text-xs font-semibold text-neutral-600 dark:text-slate-300 hover:text-cyan-400 transition-colors tracking-wide uppercase shrink-0 border-b border-neutral-300 dark:border-white/15 hover:border-cyan-400/50 pb-1"
            >
              {linkLabel}
              <ArrowUpRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          )
        )}
      </div>
    );

  return (
    <Reveal className={className}>{headingRow}</Reveal>
  );
}
import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Animated SectionHeading with futuristic monospace badge, Space Grotesk title,
 * and glowing divider accent.
 */
export const SectionHeading = ({
  tag = '',
  title,
  subtitle = '',
  description = '',
  align = 'left',
  action = null,
  className = '',
}) => {
  const isCenter = align === 'center';
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0.92, y: 12 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 'some' }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={cn(
        'mb-6 sm:mb-8 flex flex-col',
        isCenter ? 'items-center text-center' : 'items-start text-left',
        action && !isCenter ? 'md:flex-row md:items-end md:justify-between' : '',
        className
      )}
    >
      <div className={cn('max-w-2xl', isCenter ? 'mx-auto' : '')}>
        {tag && (
          <div className="inline-flex items-center gap-2 mb-3 px-3 py-1 rounded-full bg-lab-panel/90 border border-sky-400/30 text-[11px] font-mono text-lab-cyan tracking-widest uppercase shadow-[0_0_16px_-6px_rgba(56,189,248,0.4)]">
            <span className="w-1.5 h-1.5 rounded-full bg-lab-cyan animate-pulse-subtle" />
            <span>{tag}</span>
          </div>
        )}

        <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold tracking-tight text-lab-text-primary leading-tight">
          {title}
        </h2>

        {/* Neon accent underline */}
        <div
          className={cn(
            'mt-2.5 h-[2px] w-16 rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500',
            isCenter ? 'mx-auto' : ''
          )}
        />

        {subtitle && (
          <p className="mt-3 text-sm sm:text-base font-medium text-lab-cyan font-mono">
            {subtitle}
          </p>
        )}

        {description && (
          <p className="mt-2.5 text-sm sm:text-base text-lab-text-secondary leading-relaxed">
            {description}
          </p>
        )}
      </div>

      {action && (
        <div className={cn('mt-4 md:mt-0 shrink-0', isCenter ? 'mt-6' : '')}>
          {action}
        </div>
      )}
    </motion.div>
  );
};

export default SectionHeading;

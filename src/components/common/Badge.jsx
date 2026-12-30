import React from 'react';
import { cn } from '../../utils/cn';

/**
 * Reusable Badge component for tech tags, status badges, and system indicators.
 */
export const Badge = ({
  children,
  variant = 'default',
  size = 'md',
  dot = false,
  dotPulse = true,
  className = '',
  icon: Icon = null,
}) => {
  const baseStyles =
    'inline-flex items-center font-mono tracking-wide rounded-full transition-colors';

  const variants = {
    default: 'bg-lab-panel/90 text-lab-text-secondary border border-lab-border',
    cyan: 'bg-sky-500/10 text-sky-600 dark:text-sky-300 border border-sky-500/35',
    indigo: 'bg-indigo-500/10 text-indigo-600 dark:text-indigo-300 border border-indigo-500/35',
    purple: 'bg-purple-500/10 text-purple-600 dark:text-purple-300 border border-purple-500/35',
    emerald: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300 border border-emerald-500/35',
    amber: 'bg-amber-500/10 text-amber-600 dark:text-amber-300 border border-amber-500/35',
    rose: 'bg-rose-500/10 text-rose-600 dark:text-rose-300 border border-rose-500/35',
    outline: 'bg-transparent text-lab-text-secondary border border-lab-border',
  };

  const sizes = {
    sm: 'text-[10px] px-2.5 py-0.5 gap-1',
    md: 'text-xs px-3 py-1 gap-1.5',
    lg: 'text-sm px-3.5 py-1.5 gap-2',
  };

  const dotColors = {
    default: 'bg-lab-text-muted',
    cyan: 'bg-sky-400',
    indigo: 'bg-indigo-400',
    purple: 'bg-purple-400',
    emerald: 'bg-emerald-400',
    amber: 'bg-amber-400',
    rose: 'bg-rose-400',
    outline: 'bg-lab-text-secondary',
  };

  return (
    <span
      className={cn(
        baseStyles,
        variants[variant] || variants.default,
        sizes[size] || sizes.md,
        className
      )}
    >
      {dot && (
        <span
          className={cn(
            'w-1.5 h-1.5 rounded-full shrink-0',
            dotColors[variant] || dotColors.default,
            dotPulse && 'animate-pulse-subtle'
          )}
        />
      )}
      {Icon && <Icon className="w-3.5 h-3.5 shrink-0" />}
      <span>{children}</span>
    </span>
  );
};

export default Badge;

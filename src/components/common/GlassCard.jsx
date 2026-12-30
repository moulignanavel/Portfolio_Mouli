import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';

/**
 * GlassCard component with premium futuristic glassmorphism & neon hover beams.
 */
export const GlassCard = ({
  children,
  className = '',
  hoverEffect = true,
  glow = 'none',
  padding = 'md',
  ...props
}) => {
  const paddings = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-5 sm:p-6',
    lg: 'p-6 sm:p-8',
  };

  const glows = {
    none: '',
    cyan: 'hover:shadow-[0_8px_30px_-8px_rgba(56,189,248,0.3)] hover:border-sky-400/50',
    indigo: 'hover:shadow-[0_8px_30px_-8px_rgba(129,140,248,0.3)] hover:border-indigo-400/50',
    purple: 'hover:shadow-[0_8px_30px_-8px_rgba(168,85,247,0.32)] hover:border-purple-400/50',
    emerald: 'hover:shadow-[0_8px_30px_-8px_rgba(16,185,129,0.28)] hover:border-emerald-400/50',
    amber: 'hover:shadow-[0_8px_30px_-8px_rgba(245,158,11,0.28)] hover:border-amber-400/50',
    rose: 'hover:shadow-[0_8px_30px_-8px_rgba(244,63,94,0.28)] hover:border-rose-400/50',
  };

  return (
    <motion.div
      whileHover={hoverEffect ? { y: -3, scale: 1.005 } : undefined}
      transition={{ duration: 0.22, ease: [0.21, 0.47, 0.32, 0.98] }}
      className={cn(
        'group glass-panel-premium rounded-2xl relative overflow-hidden transition-all duration-300',
        hoverEffect && 'hover:bg-lab-panel-hover',
        glows[glow] || '',
        paddings[padding],
        className
      )}
      {...props}
    >
      <div className="absolute inset-x-0 top-0 h-[1.5px] bg-gradient-to-r from-transparent via-sky-400/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" />
      <div className="absolute top-0 -left-full group-hover:left-[200%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-12 transition-all duration-1000 ease-in-out pointer-events-none" />
      {children}
    </motion.div>
  );
};

export default GlassCard;

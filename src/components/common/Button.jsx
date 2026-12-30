import React from 'react';
import { motion } from 'framer-motion';
import { cn } from '../../utils/cn';
import { Loader2 } from 'lucide-react';
import { soundEngine } from '../../utils/soundEngine';

/**
 * Reusable Button component with futuristic neon glow accents & tactile Framer Motion feel.
 */
export const Button = React.forwardRef(
  (
    {
      children,
      variant = 'primary',
      size = 'md',
      icon: Icon = null,
      iconPosition = 'left',
      loading = false,
      disabled = false,
      fullWidth = false,
      className = '',
      type = 'button',
      onClick,
      ...props
    },
    ref
  ) => {
    const baseStyles =
      'group relative overflow-hidden inline-flex items-center justify-center font-medium transition-all duration-250 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lab-cyan/60 focus-visible:ring-offset-2 focus-visible:ring-offset-lab-bg disabled:opacity-50 disabled:pointer-events-none select-none cursor-pointer';

    const variants = {
      primary:
        'bg-gradient-to-r from-sky-400 via-indigo-500 to-purple-500 text-white font-semibold shadow-[0_0_24px_-6px_rgba(99,102,241,0.65)] hover:shadow-[0_0_32px_-4px_rgba(56,189,248,0.75)] border border-white/15',
      secondary:
        'bg-lab-panel/90 text-lab-text-primary border border-lab-border hover:border-sky-400/50 hover:bg-lab-panel-hover hover:shadow-[0_0_20px_-6px_rgba(56,189,248,0.35)]',
      outline:
        'bg-transparent text-lab-text-primary border border-lab-border hover:border-lab-cyan hover:text-lab-cyan hover:bg-sky-500/5',
      ghost:
        'bg-transparent text-lab-text-secondary hover:text-lab-text-primary hover:bg-lab-panel/80',
      glass:
        'glass-panel-premium text-lab-text-primary hover:border-sky-400/50',
    };

    const sizes = {
      sm: 'text-xs px-3.5 py-1.5 rounded-lab-sm gap-1.5',
      md: 'text-sm px-4 py-2 rounded-lab gap-2',
      lg: 'text-sm sm:text-base px-6 py-3 rounded-lab gap-2.5',
    };

    const isInteractive = !disabled && !loading;

    const handleClick = (e) => {
      if (isInteractive) soundEngine.playClick();
      onClick?.(e);
    };

    return (
      <motion.button
        ref={ref}
        type={type}
        disabled={disabled || loading}
        onClick={handleClick}
        whileHover={isInteractive ? { scale: 1.025, y: -1 } : undefined}
        whileTap={isInteractive ? { scale: 0.97 } : undefined}
        transition={{ type: 'spring', stiffness: 420, damping: 24 }}
        className={cn(
          baseStyles,
          variants[variant] || variants.primary,
          sizes[size] || sizes.md,
          fullWidth ? 'w-full' : '',
          className
        )}
        {...props}
      >
        {/* Subtle shimmer sweep on primary buttons */}
        {variant === 'primary' && (
          <span className="absolute inset-0 -translate-x-full group-hover:translate-x-full transition-transform duration-700 bg-gradient-to-r from-transparent via-white/25 to-transparent pointer-events-none" />
        )}

        {loading ? (
          <Loader2 className="w-4 h-4 animate-spin text-current shrink-0 relative z-10" />
        ) : Icon && iconPosition === 'left' ? (
          <Icon className="w-4 h-4 shrink-0 relative z-10 transition-transform duration-200 group-hover:-translate-x-0.5" />
        ) : null}

        <span className="relative z-10">{children}</span>

        {!loading && Icon && iconPosition === 'right' && (
          <Icon className="w-4 h-4 shrink-0 relative z-10 transition-transform duration-200 group-hover:translate-x-1" />
        )}
      </motion.button>
    );
  }
);

Button.displayName = 'Button';

export default Button;

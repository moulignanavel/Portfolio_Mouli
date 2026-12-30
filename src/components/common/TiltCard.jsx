import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';

const GLOW_HEX = {
  none: '56, 189, 248',
  cyan: '56, 189, 248',
  indigo: '129, 140, 248',
  emerald: '16, 185, 129',
  amber: '245, 158, 11',
  rose: '244, 63, 94',
  purple: '168, 85, 247',
};

const BORDER_HOVER = {
  none: 'hover:border-lab-border-highlight',
  cyan: 'hover:border-sky-400/55 hover:shadow-[0_10px_38px_-10px_rgba(56,189,248,0.3)]',
  indigo: 'hover:border-indigo-400/55 hover:shadow-[0_10px_38px_-10px_rgba(129,140,248,0.32)]',
  emerald: 'hover:border-emerald-400/55 hover:shadow-[0_10px_38px_-10px_rgba(16,185,129,0.3)]',
  amber: 'hover:border-amber-400/55 hover:shadow-[0_10px_38px_-10px_rgba(245,158,11,0.3)]',
  rose: 'hover:border-rose-400/55 hover:shadow-[0_10px_38px_-10px_rgba(244,63,94,0.3)]',
  purple: 'hover:border-purple-400/55 hover:shadow-[0_10px_38px_-10px_rgba(168,85,247,0.32)]',
};

const PADDINGS = {
  none: 'p-0',
  sm: 'p-4',
  md: 'p-5 sm:p-6',
  lg: 'p-6 sm:p-8',
};

/**
 * High-performance 3D perspective TiltCard with cursor-tracked radial neon spotlight.
 * Uses Framer Motion motion values directly so mouse moves trigger zero React re-renders.
 */
export const TiltCard = ({
  children,
  className = '',
  glow = 'cyan',
  padding = 'md',
  maxTilt = 7,
  disabled = false,
  ...props
}) => {
  const ref = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const px = useMotionValue(0.5);
  const py = useMotionValue(0.5);
  const spotX = useMotionValue(-300);
  const spotY = useMotionValue(-300);
  const hovering = useMotionValue(0);

  const springConfig = { stiffness: 260, damping: 24, mass: 0.4 };
  const rotateX = useSpring(useTransform(py, [0, 1], [maxTilt, -maxTilt]), springConfig);
  const rotateY = useSpring(useTransform(px, [0, 1], [-maxTilt, maxTilt]), springConfig);
  const spotOpacity = useSpring(hovering, { stiffness: 220, damping: 24 });

  const rgb = GLOW_HEX[glow] || GLOW_HEX.cyan;
  const spotlightBg = useMotionTemplate`radial-gradient(280px circle at ${spotX}px ${spotY}px, rgba(${rgb}, 0.16), transparent 72%)`;

  const canTilt = !prefersReducedMotion && !disabled;

  const handleMouseMove = (e) => {
    if (!canTilt || !ref.current) return;
    if (window.matchMedia && window.matchMedia('(pointer: coarse)').matches) return;
    const rect = ref.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    spotX.set(x);
    spotY.set(y);
    px.set(Math.max(0, Math.min(1, x / rect.width)));
    py.set(Math.max(0, Math.min(1, y / rect.height)));
    hovering.set(1);
  };

  const handleMouseLeave = () => {
    px.set(0.5);
    py.set(0.5);
    hovering.set(0);
  };

  return (
    <motion.div
      ref={ref}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      style={
        canTilt
          ? {
              rotateX,
              rotateY,
              transformPerspective: 1000,
              transformStyle: 'preserve-3d',
            }
          : undefined
      }
      className={cn(
        'group glass-panel-premium rounded-2xl relative overflow-hidden transition-[border-color,box-shadow,background-color] duration-300',
        BORDER_HOVER[glow] || BORDER_HOVER.cyan,
        PADDINGS[padding],
        className
      )}
      {...props}
    >
      {/* Top neon beam edge */}
      <div
        className="absolute inset-x-0 top-0 h-[1.5px] opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
        style={{
          background: `linear-gradient(90deg, transparent, rgba(${rgb}, 0.9), transparent)`,
        }}
      />

      {/* Cursor-reactive neon spotlight */}
      {canTilt && (
        <motion.div
          className="absolute inset-0 pointer-events-none z-0"
          style={{ background: spotlightBg, opacity: spotOpacity }}
        />
      )}

      {/* Subtle holographic shimmer sweep on hover */}
      <div className="absolute top-0 -left-full group-hover:left-[200%] w-1/2 h-full bg-gradient-to-r from-transparent via-white/[0.06] to-transparent skew-x-12 transition-all duration-1000 ease-in-out pointer-events-none z-0" />

      <div className="relative z-10 h-full flex flex-col justify-between">
        {children}
      </div>
    </motion.div>
  );
};

export default TiltCard;

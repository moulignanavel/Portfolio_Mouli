import React, { useEffect, useState } from 'react';
import { motion, useSpring } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Precision dual-layer custom cursor with glowing neon ring, inner cyan core dot,
 * dynamic interactive expansion, and automatic disable on touch devices or reduced motion.
 */
export const CustomCursor = () => {
  const prefersReducedMotion = useReducedMotion();
  const [isVisible, setIsVisible] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [isClicked, setIsClicked] = useState(false);

  const cursorX = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.35 });
  const cursorY = useSpring(-100, { stiffness: 420, damping: 32, mass: 0.35 });
  const dotX = useSpring(-100, { stiffness: 900, damping: 45, mass: 0.15 });
  const dotY = useSpring(-100, { stiffness: 900, damping: 45, mass: 0.15 });

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const isTouch = window.matchMedia('(pointer: coarse)').matches;
    if (isTouch || prefersReducedMotion) {
      document.documentElement.classList.remove('custom-cursor-active');
      return;
    }

    document.documentElement.classList.add('custom-cursor-active');

    const handleMouseMove = (e) => {
      const { clientX, clientY } = e;
      dotX.set(clientX);
      dotY.set(clientY);
      cursorX.set(clientX);
      cursorY.set(clientY);
      setIsVisible(true);

      const target = e.target;
      const interactive = Boolean(
        target?.closest?.('a, button, input, textarea, select, [role="button"], .cursor-pointer')
      );
      setIsHovered(interactive);
    };

    const handleMouseDown = () => setIsClicked(true);
    const handleMouseUp = () => setIsClicked(false);
    const handleMouseLeave = () => setIsVisible(false);
    const handleMouseEnter = () => setIsVisible(true);

    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    window.addEventListener('mousedown', handleMouseDown);
    window.addEventListener('mouseup', handleMouseUp);
    document.addEventListener('mouseleave', handleMouseLeave);
    document.addEventListener('mouseenter', handleMouseEnter);

    return () => {
      document.documentElement.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mousedown', handleMouseDown);
      window.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('mouseleave', handleMouseLeave);
      document.removeEventListener('mouseenter', handleMouseEnter);
    };
  }, [cursorX, cursorY, dotX, dotY, prefersReducedMotion]);

  if (!isVisible || prefersReducedMotion) return null;

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 pointer-events-none z-[9999] rounded-full border backdrop-blur-[1px]"
        style={{
          x: cursorX,
          y: cursorY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          width: isHovered ? 38 : isClicked ? 18 : 24,
          height: isHovered ? 38 : isClicked ? 18 : 24,
          borderColor: isHovered ? 'rgba(168, 85, 247, 0.9)' : 'rgba(56, 189, 248, 0.5)',
          backgroundColor: isHovered ? 'rgba(168, 85, 247, 0.14)' : 'rgba(56, 189, 248, 0.05)',
          scale: isClicked ? 0.85 : 1,
        }}
        transition={{ type: 'spring', stiffness: 380, damping: 26 }}
        aria-hidden="true"
      />

      <motion.div
        className="fixed top-0 left-0 w-1.5 h-1.5 rounded-full bg-sky-300 shadow-[0_0_10px_rgba(56,189,248,0.95)] pointer-events-none z-[9999]"
        style={{
          x: dotX,
          y: dotY,
          translateX: '-50%',
          translateY: '-50%',
        }}
        animate={{
          scale: isHovered ? 1.45 : isClicked ? 0.6 : 1,
          backgroundColor: isHovered ? '#C084FC' : '#38BDF8',
        }}
        transition={{ duration: 0.12 }}
        aria-hidden="true"
      />
    </>
  );
};

export default CustomCursor;

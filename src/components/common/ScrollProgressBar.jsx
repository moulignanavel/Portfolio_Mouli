import React from 'react';
import { motion, useScroll, useSpring } from 'framer-motion';

/**
 * Razor-thin neon gradient scroll progress indicator pinned to the top edge of the viewport.
 */
export const ScrollProgressBar = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 200,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-[70] pointer-events-none bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-500 shadow-[0_0_12px_rgba(56,189,248,0.8)]"
      aria-hidden="true"
    />
  );
};

export default ScrollProgressBar;

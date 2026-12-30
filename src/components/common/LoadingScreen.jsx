import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';

const SESSION_KEY = 'mouli-universe-booted';

/**
 * Sleek futuristic loading/boot transition.
 * Plays once per session (~1.1s), skippable on click, respects reduced-motion.
 */
export const LoadingScreen = ({ onComplete }) => {
  const prefersReducedMotion = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (!visible) {
      onComplete?.();
      return;
    }

    if (prefersReducedMotion) {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {}
      setVisible(false);
      onComplete?.();
      return;
    }

    const start = performance.now();
    const duration = 1050;
    let rafId = null;
    let closeTimer = null;

    const tick = (now) => {
      const elapsed = now - start;
      const pct = Math.min(100, Math.round((elapsed / duration) * 100));
      setProgress(pct);
      if (elapsed < duration) {
        rafId = requestAnimationFrame(tick);
      } else {
        closeTimer = setTimeout(() => {
          try {
            sessionStorage.setItem(SESSION_KEY, '1');
          } catch {}
          setVisible(false);
          onComplete?.();
        }, 120);
      }
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      if (closeTimer) clearTimeout(closeTimer);
    };
  }, [visible, prefersReducedMotion, onComplete]);

  const handleSkip = () => {
    try {
      sessionStorage.setItem(SESSION_KEY, '1');
    } catch {}
    setVisible(false);
    onComplete?.();
  };

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="loader"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, scale: 1.04, filter: 'blur(8px)' }}
          transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
          onClick={handleSkip}
          className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-[#04060E] text-white cursor-pointer select-none overflow-hidden"
          role="dialog"
          aria-label="Loading Developer Universe"
        >
          {/* Ambient radial glow */}
          <div className="absolute w-[420px] h-[420px] rounded-full bg-gradient-to-tr from-sky-500/20 via-indigo-500/20 to-purple-500/20 blur-3xl pointer-events-none" />

          {/* Orbital core emblem */}
          <div className="relative w-28 h-28 flex items-center justify-center mb-7">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-0 rounded-full border border-sky-400/40 border-t-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.28)]"
            />
            <motion.div
              animate={{ rotate: -360 }}
              transition={{ duration: 2.6, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-3 rounded-full border border-purple-400/40 border-b-purple-300"
            />
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.4, ease: 'easeOut' }}
              className="relative w-14 h-14 rounded-2xl bg-[#0B1124] border border-sky-400/50 flex items-center justify-center font-mono text-base font-extrabold text-sky-300 shadow-[0_0_30px_rgba(56,189,248,0.4)]"
            >
              &lt;M/&gt;
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-center space-y-1.5 relative z-10 px-6"
          >
            <p className="font-display text-lg sm:text-xl font-bold tracking-tight text-white">
              MOWLEESWARAN <span className="text-sky-400">G</span>
            </p>
            <p className="font-mono text-[11px] tracking-[0.22em] text-indigo-300/90 uppercase">
              {progress < 40
                ? 'INITIALIZING_CORE...'
                : progress < 80
                ? 'LOADING_3D_UNIVERSE...'
                : 'SYSTEM_ONLINE'}
            </p>
          </motion.div>

          {/* Progress rail */}
          <div className="mt-6 w-56 h-1 rounded-full bg-white/10 overflow-hidden relative z-10">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400 transition-[width] duration-75 ease-out shadow-[0_0_12px_rgba(56,189,248,0.7)]"
              style={{ width: `${progress}%` }}
            />
          </div>

          <span className="mt-3 font-mono text-[10px] text-slate-400 tracking-widest">
            {progress}% • CLICK ANYWHERE TO SKIP
          </span>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default LoadingScreen;

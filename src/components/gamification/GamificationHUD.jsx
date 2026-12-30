import React, { useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Trophy,
  Sparkles,
  CheckCircle2,
  Lock,
  X,
  Volume2,
  VolumeX,
  RotateCcw,
  Compass,
  Zap,
} from 'lucide-react';
import {
  useGamification,
  SECTION_MILESTONES,
  BONUS_ACHIEVEMENTS,
  LEVELS,
} from '../../context/GamificationContext';
import { cn } from '../../utils/cn';

const TOAST_ACCENTS = {
  cyan: 'border-sky-400/50 text-sky-600 dark:text-sky-300 shadow-[0_0_24px_rgba(56,189,248,0.22)]',
  indigo: 'border-indigo-400/50 text-indigo-600 dark:text-indigo-300 shadow-[0_0_24px_rgba(129,140,248,0.22)]',
  emerald: 'border-emerald-400/50 text-emerald-600 dark:text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.22)]',
  amber: 'border-amber-400/50 text-amber-600 dark:text-amber-300 shadow-[0_0_24px_rgba(245,158,11,0.22)]',
  purple: 'border-purple-400/50 text-purple-600 dark:text-purple-300 shadow-[0_0_24px_rgba(168,85,247,0.25)]',
};

/**
 * Non-intrusive Gamification HUD overlay:
 * - Subtle Level-Up celebration banner (top-center, auto-dismissing)
 * - Stacked achievement & milestone toast alerts (bottom-right, auto-dismissing)
 * - Expandable Mission Log drawer (opened by clicking the XP chip in the Navbar)
 */
export const GamificationHUD = () => {
  const {
    xp,
    level,
    levelTitle,
    levelColor,
    nextLevel,
    levelProgress,
    visitedSections,
    unlockedAchievements,
    explorationPercent,
    soundEnabled,
    toastQueue,
    levelUpBanner,
    drawerOpen,
    setDrawerOpen,
    toggleSound,
    dismissToast,
    resetProgress,
  } = useGamification();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape' && drawerOpen) setDrawerOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerOpen, setDrawerOpen]);

  const activeToast = toastQueue[0];

  const jumpToSection = (id) => {
    setDrawerOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <>
      {/* Subtle Top-Center Level-Up Notification Banner */}
      <AnimatePresence>
        {levelUpBanner && (
          <motion.div
            initial={{ opacity: 0, y: -28, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -24, scale: 0.95 }}
            transition={{ type: 'spring', stiffness: 360, damping: 26 }}
            className="fixed top-20 left-1/2 -translate-x-1/2 z-[90] pointer-events-none px-4 w-full max-w-sm"
            role="status"
            aria-live="polite"
          >
            <div className="relative overflow-hidden rounded-xl border border-purple-400/50 bg-[#0B1022]/95 backdrop-blur-xl px-5 py-3 shadow-[0_0_40px_rgba(168,85,247,0.35)]">
              <div className="absolute inset-0 bg-gradient-to-r from-sky-500/15 via-purple-500/20 to-emerald-500/15 pointer-events-none" />
              <div className="relative flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-lg flex items-center justify-center border border-white/15 shrink-0"
                  style={{ background: `${levelUpBanner.color}22` }}
                >
                  <Sparkles className="w-5 h-5" style={{ color: levelUpBanner.color }} />
                </div>
                <div className="min-w-0">
                  <div className="font-mono text-[10px] tracking-[0.2em] text-purple-300 uppercase">
                    // LEVEL_UP_UNLOCKED
                  </div>
                  <div className="font-display font-bold text-sm sm:text-base text-white flex items-center gap-2">
                    <span>LVL {levelUpBanner.level}</span>
                    <span className="text-white/40">•</span>
                    <span style={{ color: levelUpBanner.color }} className="font-mono text-xs truncate">
                      {levelUpBanner.title}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Non-Intrusive Bottom-Right Achievement / Milestone Toast */}
      <div className="fixed bottom-5 right-5 z-[85] pointer-events-none max-w-[calc(100vw-2.5rem)] w-80">
        <AnimatePresence mode="wait">
          {activeToast && (
            <motion.div
              key={activeToast.uid}
              initial={{ opacity: 0, x: 40, y: 12, scale: 0.94 }}
              animate={{ opacity: 1, x: 0, y: 0, scale: 1 }}
              exit={{ opacity: 0, x: 40, scale: 0.92 }}
              transition={{ type: 'spring', stiffness: 360, damping: 28 }}
              className={cn(
                'pointer-events-auto relative overflow-hidden rounded-xl border bg-lab-panel/95 backdrop-blur-xl px-4 py-3',
                TOAST_ACCENTS[activeToast.color] || TOAST_ACCENTS.cyan
              )}
              role="status"
              aria-live="polite"
            >
              <div className="flex items-start gap-3">
                <div className="w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center shrink-0 mt-0.5">
                  {activeToast.kind === 'achievement' ? (
                    <Trophy className="w-4 h-4 text-amber-400" />
                  ) : (
                    <Zap className="w-4 h-4 text-lab-cyan" />
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[10px] uppercase tracking-wider opacity-80">
                      {activeToast.kind === 'achievement' ? 'ACHIEVEMENT UNLOCKED' : 'EXPLORATION BONUS'}
                    </span>
                    <span className="font-mono text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 shrink-0">
                      +{activeToast.xp} XP
                    </span>
                  </div>
                  <p className="font-mono text-xs font-bold text-lab-text-primary mt-0.5 truncate">
                    {activeToast.title}
                  </p>
                  <p className="text-[11px] text-lab-text-secondary leading-snug mt-0.5">
                    {activeToast.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => dismissToast(activeToast.uid)}
                  aria-label="Dismiss notification"
                  className="text-lab-text-muted hover:text-lab-text-primary transition-colors p-0.5 cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              </div>
              {/* Auto-dismiss timer progress bar */}
              <motion.div
                initial={{ scaleX: 1 }}
                animate={{ scaleX: 0 }}
                transition={{ duration: 3.4, ease: 'linear' }}
                className="h-[2px] w-full origin-left bg-gradient-to-r from-lab-cyan via-indigo-400 to-purple-400 mt-2.5 rounded-full"
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Expandable Mission Log / Explorer Progress Drawer */}
      <AnimatePresence>
        {drawerOpen && (
          <>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setDrawerOpen(false)}
              className="fixed inset-0 bg-black/55 backdrop-blur-sm z-[94]"
            />
            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="fixed top-0 right-0 bottom-0 w-full max-w-md z-[95] bg-lab-subtle/98 backdrop-blur-2xl border-l border-lab-border flex flex-col shadow-2xl"
              aria-label="Explorer Mission Log"
            >
              {/* Drawer Header */}
              <div className="p-5 border-b border-lab-border flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-lg bg-lab-panel border border-lab-cyan/30 flex items-center justify-center text-lab-cyan">
                    <Compass className="w-5 h-5" />
                  </div>
                  <div>
                    <h2 className="font-mono text-sm font-bold text-lab-text-primary tracking-wide">
                      EXPLORER_LOG
                    </h2>
                    <p className="font-mono text-[10px] text-lab-text-muted">
                      Optional portfolio progress tracker
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setDrawerOpen(false)}
                  aria-label="Close Explorer Log"
                  className="w-8 h-8 rounded-lg bg-lab-panel border border-lab-border flex items-center justify-center text-lab-text-secondary hover:text-lab-cyan hover:border-lab-cyan/40 transition-colors cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              {/* Drawer Scroll Body */}
              <div className="flex-1 overflow-y-auto p-5 space-y-6">
                {/* Level & XP Card */}
                <div className="p-4 rounded-xl bg-lab-panel/80 border border-lab-border relative overflow-hidden">
                  <div className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl opacity-30 pointer-events-none" style={{ backgroundColor: levelColor }} />
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <span className="font-mono text-[10px] text-lab-text-muted uppercase tracking-widest block">
                        Current Rank
                      </span>
                      <div className="font-display text-xl font-bold text-lab-text-primary flex items-center gap-2">
                        <span>LVL {level}</span>
                        <span className="font-mono text-xs px-2 py-0.5 rounded-full border border-white/15 bg-white/5" style={{ color: levelColor }}>
                          {levelTitle}
                        </span>
                      </div>
                    </div>
                    <div className="text-right">
                      <span className="font-mono text-lg font-extrabold text-lab-cyan">{xp}</span>
                      <span className="font-mono text-[10px] text-lab-text-muted block">TOTAL XP</span>
                    </div>
                  </div>

                  {/* Progress to next level */}
                  <div className="space-y-1.5">
                    <div className="flex justify-between font-mono text-[10px] text-lab-text-secondary">
                      <span>{explorationPercent}% Universe Explored</span>
                      <span>
                        {nextLevel ? `${nextLevel.minXp - xp} XP to LVL ${nextLevel.level}` : 'MAX RANK'}
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-lab-bg overflow-hidden border border-lab-border">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${levelProgress}%` }}
                        transition={{ duration: 0.6, ease: 'easeOut' }}
                        className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400"
                      />
                    </div>
                  </div>

                  {/* Level ladder chips */}
                  <div className="grid grid-cols-5 gap-1.5 mt-4">
                    {LEVELS.map((l) => {
                      const reached = level >= l.level;
                      return (
                        <div
                          key={l.level}
                          className={cn(
                            'text-center py-1 rounded text-[9px] font-mono border transition-colors',
                            reached
                              ? 'border-lab-cyan/40 bg-lab-cyan/10 text-lab-cyan font-bold'
                              : 'border-lab-border bg-lab-bg/40 text-lab-text-muted'
                          )}
                        >
                          L{l.level}
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Section Milestones */}
                <div>
                  <h3 className="font-mono text-xs font-bold text-lab-text-primary uppercase tracking-wider mb-3 flex items-center justify-between">
                    <span>// Sector Scan</span>
                    <span className="text-lab-cyan">
                      {visitedSections.length}/{SECTION_MILESTONES.length}
                    </span>
                  </h3>
                  <div className="grid grid-cols-1 gap-2">
                    {SECTION_MILESTONES.map((sec) => {
                      const done = visitedSections.includes(sec.id);
                      return (
                        <button
                          key={sec.id}
                          onClick={() => jumpToSection(sec.id)}
                          className={cn(
                            'flex items-center justify-between px-3 py-2 rounded-lg border text-left transition-all cursor-pointer',
                            done
                              ? 'bg-emerald-500/5 border-emerald-500/30 hover:border-emerald-400/50'
                              : 'bg-lab-panel/50 border-lab-border hover:border-lab-cyan/40'
                          )}
                        >
                          <div className="flex items-center gap-2.5 min-w-0">
                            {done ? (
                              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                            ) : (
                              <div className="w-4 h-4 rounded-full border border-lab-text-muted/50 shrink-0" />
                            )}
                            <span className="font-mono text-xs text-lab-text-primary truncate">
                              {sec.label}
                            </span>
                          </div>
                          <span
                            className={cn(
                              'font-mono text-[10px] shrink-0',
                              done ? 'text-emerald-400' : 'text-lab-text-muted'
                            )}
                          >
                            {done ? 'SCANNED' : `+${sec.xp} XP`}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Bonus Achievements */}
                <div>
                  <h3 className="font-mono text-xs font-bold text-lab-text-primary uppercase tracking-wider mb-3 flex items-center justify-between">
                    <span>// Achievements</span>
                    <span className="text-amber-400">
                      {unlockedAchievements.length}/{BONUS_ACHIEVEMENTS.length}
                    </span>
                  </h3>
                  <div className="space-y-2">
                    {BONUS_ACHIEVEMENTS.map((ach) => {
                      const unlocked = unlockedAchievements.includes(ach.id);
                      return (
                        <div
                          key={ach.id}
                          className={cn(
                            'p-3 rounded-lg border transition-all',
                            unlocked
                              ? 'bg-amber-500/5 border-amber-400/35'
                              : 'bg-lab-panel/40 border-lab-border opacity-70'
                          )}
                        >
                          <div className="flex items-center justify-between gap-2">
                            <div className="flex items-center gap-2 min-w-0">
                              {unlocked ? (
                                <Trophy className="w-4 h-4 text-amber-400 shrink-0" />
                              ) : (
                                <Lock className="w-3.5 h-3.5 text-lab-text-muted shrink-0" />
                              )}
                              <span className="font-mono text-xs font-bold text-lab-text-primary truncate">
                                {ach.title}
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-amber-400 shrink-0">
                              +{ach.xp} XP
                            </span>
                          </div>
                          <p className="text-[11px] text-lab-text-secondary mt-1 pl-6">
                            {ach.description}
                          </p>
                        </div>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Drawer Footer Controls */}
              <div className="p-4 border-t border-lab-border flex items-center justify-between gap-3 bg-lab-panel/50">
                <button
                  onClick={toggleSound}
                  className={cn(
                    'flex items-center gap-2 px-3 py-2 rounded-lg border font-mono text-xs transition-all cursor-pointer',
                    soundEnabled
                      ? 'bg-lab-cyan/15 border-lab-cyan/40 text-lab-cyan'
                      : 'bg-lab-panel border-lab-border text-lab-text-secondary hover:text-lab-text-primary'
                  )}
                >
                  {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  <span>{soundEnabled ? 'SFX: ON' : 'SFX: MUTED'}</span>
                </button>
                <button
                  onClick={resetProgress}
                  className="flex items-center gap-1.5 px-3 py-2 rounded-lg border border-lab-border bg-lab-panel text-lab-text-muted hover:text-rose-400 hover:border-rose-400/40 font-mono text-xs transition-all cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset XP</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default GamificationHUD;

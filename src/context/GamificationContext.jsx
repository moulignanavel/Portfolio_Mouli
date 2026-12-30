import React, { createContext, useContext, useState, useEffect, useCallback, useRef } from 'react';
import { soundEngine } from '../utils/soundEngine';

const STORAGE_KEY = 'mouli-portfolio-gamification-v1';

export const LEVELS = [
  { level: 1, title: 'NEURAL_INIT', minXp: 0, color: '#38BDF8' },
  { level: 2, title: 'CODE_EXPLORER', minXp: 120, color: '#60A5FA' },
  { level: 3, title: 'STACK_SCOUT', minXp: 260, color: '#818CF8' },
  { level: 4, title: 'SYSTEM_ARCHITECT', minXp: 420, color: '#A855F7' },
  { level: 5, title: 'UNIVERSE_MASTER', minXp: 600, color: '#10B981' },
];

export const SECTION_MILESTONES = [
  { id: 'home', label: 'Orbital Core', xp: 30, badge: 'Signal Locked' },
  { id: 'about', label: 'About Me', xp: 40, badge: 'Dossier Read' },
  { id: 'skills', label: 'Skills Universe', xp: 50, badge: 'Stack Scanned' },
  { id: 'projects', label: 'Projects Deck', xp: 60, badge: 'Builds Inspected' },
  { id: 'experience', label: 'Experience', xp: 50, badge: 'Timeline Traced' },
  { id: 'achievements', label: 'Achievements', xp: 45, badge: 'Trophies Viewed' },
  { id: 'certifications', label: 'Certifications', xp: 45, badge: 'Credentials Verified' },
  { id: 'education', label: 'Education', xp: 35, badge: 'Origin Logged' },
  { id: 'contact', label: 'Contact Console', xp: 45, badge: 'Channel Open' },
];

export const BONUS_ACHIEVEMENTS = [
  {
    id: 'tech_explorer',
    title: 'Orbit Navigator',
    description: 'Interacted with a technology node in the 3D universe.',
    xp: 40,
    color: 'cyan',
  },
  {
    id: 'code_inspector',
    title: 'Source Inspector',
    description: 'Copied the DeveloperService.java blueprint snippet.',
    xp: 35,
    color: 'indigo',
  },
  {
    id: 'project_scout',
    title: 'Build Analyst',
    description: 'Opened a project dossier or live deployment preview.',
    xp: 50,
    color: 'emerald',
  },
  {
    id: 'credential_verifier',
    title: 'Trust Verifier',
    description: 'Inspected a verified certification credential.',
    xp: 45,
    color: 'amber',
  },
  {
    id: 'resume_collector',
    title: 'Dossier Acquired',
    description: 'Downloaded or opened Mowleeswaran G’s resume.',
    xp: 50,
    color: 'purple',
  },
  {
    id: 'signal_sender',
    title: 'Comms Established',
    description: 'Copied email or transmitted a direct message.',
    xp: 50,
    color: 'cyan',
  },
  {
    id: 'full_scan',
    title: 'Universe Cartographer',
    description: 'Explored every section of the portfolio.',
    xp: 100,
    color: 'emerald',
  },
];

const getLevelInfo = (xp) => {
  let current = LEVELS[0];
  let next = LEVELS[1] || null;
  for (let i = 0; i < LEVELS.length; i++) {
    if (xp >= LEVELS[i].minXp) {
      current = LEVELS[i];
      next = LEVELS[i + 1] || null;
    }
  }
  const progress = next
    ? Math.min(100, Math.round(((xp - current.minXp) / (next.minXp - current.minXp)) * 100))
    : 100;
  return { current, next, progress };
};

const loadInitialState = () => {
  if (typeof window === 'undefined') {
    return { xp: 0, visitedSections: [], unlockedAchievements: [], soundEnabled: false };
  }
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return { xp: 0, visitedSections: [], unlockedAchievements: [], soundEnabled: false };
    const parsed = JSON.parse(raw);
    return {
      xp: typeof parsed.xp === 'number' ? parsed.xp : 0,
      visitedSections: Array.isArray(parsed.visitedSections) ? parsed.visitedSections : [],
      unlockedAchievements: Array.isArray(parsed.unlockedAchievements) ? parsed.unlockedAchievements : [],
      soundEnabled: Boolean(parsed.soundEnabled),
    };
  } catch {
    return { xp: 0, visitedSections: [], unlockedAchievements: [], soundEnabled: false };
  }
};

const GamificationContext = createContext(null);

export const GamificationProvider = ({ children }) => {
  const [state, setState] = useState(loadInitialState);
  const [toastQueue, setToastQueue] = useState([]);
  const [levelUpBanner, setLevelUpBanner] = useState(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  const prevLevelRef = useRef(getLevelInfo(state.xp).current.level);
  const toastTimerRef = useRef(null);
  const levelTimerRef = useRef(null);
  const toastIdRef = useRef(0);

  // Sync sound engine with state
  useEffect(() => {
    soundEngine.setEnabled(state.soundEnabled);
  }, [state.soundEnabled]);

  // Persist state to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors
    }
  }, [state]);

  const enqueueToast = useCallback((toast) => {
    toastIdRef.current += 1;
    const item = { ...toast, uid: toastIdRef.current };
    setToastQueue((prev) => [...prev.slice(-2), item]);
  }, []);

  // Auto-dismiss oldest toast
  useEffect(() => {
    if (toastQueue.length === 0) return;
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastQueue((prev) => prev.slice(1));
    }, 3400);
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, [toastQueue]);

  // Detect level-ups smoothly
  useEffect(() => {
    const info = getLevelInfo(state.xp);
    if (info.current.level > prevLevelRef.current) {
      prevLevelRef.current = info.current.level;
      setLevelUpBanner(info.current);
      soundEngine.playLevelUp();
      if (levelTimerRef.current) clearTimeout(levelTimerRef.current);
      levelTimerRef.current = setTimeout(() => {
        setLevelUpBanner(null);
      }, 3600);
    } else {
      prevLevelRef.current = info.current.level;
    }
  }, [state.xp]);

  const unlockAchievement = useCallback(
    (achievementId) => {
      const def = BONUS_ACHIEVEMENTS.find((a) => a.id === achievementId);
      if (!def) return;

      setState((prev) => {
        if (prev.unlockedAchievements.includes(achievementId)) return prev;
        enqueueToast({
          kind: 'achievement',
          title: def.title,
          subtitle: def.description,
          xp: def.xp,
          color: def.color,
        });
        soundEngine.playAchievement();
        return {
          ...prev,
          xp: prev.xp + def.xp,
          unlockedAchievements: [...prev.unlockedAchievements, achievementId],
        };
      });
    },
    [enqueueToast]
  );

  const visitSection = useCallback(
    (sectionId) => {
      const milestone = SECTION_MILESTONES.find((s) => s.id === sectionId);
      if (!milestone) return;

      setState((prev) => {
        if (prev.visitedSections.includes(sectionId)) return prev;
        const nextVisited = [...prev.visitedSections, sectionId];
        let nextXp = prev.xp + milestone.xp;
        let nextUnlocked = prev.unlockedAchievements;

        // Suppress noisy toast on initial home load so hero stays clean
        if (sectionId !== 'home') {
          enqueueToast({
            kind: 'milestone',
            title: milestone.badge,
            subtitle: `Explored ${milestone.label}`,
            xp: milestone.xp,
            color: 'cyan',
          });
          soundEngine.playXp();
        }

        // Check full exploration bonus
        if (
          nextVisited.length === SECTION_MILESTONES.length &&
          !nextUnlocked.includes('full_scan')
        ) {
          const fullDef = BONUS_ACHIEVEMENTS.find((a) => a.id === 'full_scan');
          if (fullDef) {
            nextXp += fullDef.xp;
            nextUnlocked = [...nextUnlocked, 'full_scan'];
            setTimeout(() => {
              enqueueToast({
                kind: 'achievement',
                title: fullDef.title,
                subtitle: fullDef.description,
                xp: fullDef.xp,
                color: fullDef.color,
              });
              soundEngine.playAchievement();
            }, 900);
          }
        }

        return {
          ...prev,
          xp: nextXp,
          visitedSections: nextVisited,
          unlockedAchievements: nextUnlocked,
        };
      });
    },
    [enqueueToast]
  );

  // Automatic non-intrusive IntersectionObserver tracking sections as visitor scrolls
  useEffect(() => {
    if (typeof window === 'undefined' || typeof IntersectionObserver === 'undefined') return;

    const observers = [];
    SECTION_MILESTONES.forEach((sec) => {
      const el = document.getElementById(sec.id);
      if (!el) return;
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              visitSection(sec.id);
            }
          });
        },
        { threshold: 0.25 }
      );
      observer.observe(el);
      observers.push(observer);
    });

    return () => {
      observers.forEach((obs) => obs.disconnect());
    };
  }, [visitSection]);

  const toggleSound = useCallback(() => {
    setState((prev) => {
      const next = !prev.soundEnabled;
      soundEngine.playToggle(next);
      return { ...prev, soundEnabled: next };
    });
  }, []);

  const dismissToast = useCallback((uid) => {
    setToastQueue((prev) => prev.filter((t) => t.uid !== uid));
  }, []);

  const resetProgress = useCallback(() => {
    setState((prev) => ({
      xp: 0,
      visitedSections: ['home'],
      unlockedAchievements: [],
      soundEnabled: prev.soundEnabled,
    }));
    prevLevelRef.current = 1;
    setToastQueue([]);
    setLevelUpBanner(null);
  }, []);

  const levelInfo = getLevelInfo(state.xp);
  const explorationPercent = Math.round(
    (state.visitedSections.length / SECTION_MILESTONES.length) * 100
  );

  const value = {
    xp: state.xp,
    level: levelInfo.current.level,
    levelTitle: levelInfo.current.title,
    levelColor: levelInfo.current.color,
    nextLevel: levelInfo.next,
    levelProgress: levelInfo.progress,
    visitedSections: state.visitedSections,
    unlockedAchievements: state.unlockedAchievements,
    explorationPercent,
    soundEnabled: state.soundEnabled,
    toastQueue,
    levelUpBanner,
    drawerOpen,
    setDrawerOpen,
    visitSection,
    unlockAchievement,
    toggleSound,
    dismissToast,
    resetProgress,
  };

  return (
    <GamificationContext.Provider value={value}>
      {children}
    </GamificationContext.Provider>
  );
};

export const useGamification = () => {
  const ctx = useContext(GamificationContext);
  if (!ctx) {
    throw new Error('useGamification must be used inside GamificationProvider');
  }
  return ctx;
};

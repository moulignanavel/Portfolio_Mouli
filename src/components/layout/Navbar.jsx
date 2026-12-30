import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../common/Container';
import { Button } from '../common/Button';
import { Badge } from '../common/Badge';
import { IconButton } from '../common/IconButton';
import {
  Menu,
  X,
  ChevronRight,
  Sun,
  Moon,
  Download,
  Volume2,
  VolumeX,
  Sparkles,
  CheckCircle2,
} from 'lucide-react';
import { cn } from '../../utils/cn';
import { PERSONAL_INFO } from '../../data/portfolioData';
import { useGamification } from '../../context/GamificationContext';
import { soundEngine } from '../../utils/soundEngine';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Awards' },
  { id: 'certifications', label: 'Certs' },
  { id: 'contact', label: 'Contact' },
];

/**
 * Gamified sticky navigation bar with active-section spring indicator,
 * subtle live XP progress pill, mute/unmute audio control, theme switcher,
 * Resume button, and mobile drawer navigation.
 */
export const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');

  const {
    xp,
    level,
    levelProgress,
    levelColor,
    visitedSections,
    explorationPercent,
    soundEnabled,
    toggleSound,
    setDrawerOpen,
    unlockAchievement,
  } = useGamification();

  const [theme, setTheme] = useState(() => {
    if (typeof window !== 'undefined') {
      const saved = localStorage.getItem('portfolio-theme');
      if (saved === 'light' || saved === 'dark') return saved;
    }
    return 'dark';
  });

  useEffect(() => {
    if (typeof window !== 'undefined') {
      if (theme === 'light') {
        document.documentElement.classList.add('light');
        document.documentElement.classList.remove('dark');
        document.documentElement.style.colorScheme = 'light';
        localStorage.setItem('portfolio-theme', 'light');
      } else {
        document.documentElement.classList.add('dark');
        document.documentElement.classList.remove('light');
        document.documentElement.style.colorScheme = 'dark';
        localStorage.setItem('portfolio-theme', 'dark');
      }
    }
  }, [theme]);

  const toggleTheme = () => {
    soundEngine.playClick();
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);

      const sections = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(Boolean);
      const scrollPosition = window.scrollY + 140;

      for (let i = sections.length - 1; i >= 0; i--) {
        if (sections[i].offsetTop <= scrollPosition) {
          setActiveSection(sections[i].id);
          break;
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMobileMenuOpen(false);
    };
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('resize', handleResize);
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileMenuOpen]);

  const scrollToSection = (id) => {
    soundEngine.playClick();
    setMobileMenuOpen(false);
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    } else if (id === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleResumeClick = () => {
    unlockAchievement('resume_collector');
    window.open(PERSONAL_INFO.resumeUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <header
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-lab-bg/80 backdrop-blur-xl border-b border-lab-border py-2.5 shadow-[0_8px_30px_-10px_rgba(0,0,0,0.6)]'
          : 'bg-transparent py-4'
      )}
    >
      <Container className="flex items-center justify-between gap-2">
        {/* Left: Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            scrollToSection('home');
          }}
          className="group flex items-center gap-2.5 transition-transform active:scale-95 shrink-0"
        >
          <div className="relative w-9 h-9 rounded-xl bg-lab-panel/90 border border-sky-400/35 flex items-center justify-center text-lab-cyan font-mono text-xs font-extrabold group-hover:border-purple-400/60 group-hover:shadow-[0_0_20px_rgba(56,189,248,0.4)] transition-all duration-300">
            {PERSONAL_INFO.shortTag}
            <div className="absolute inset-0 bg-gradient-to-br from-sky-400/15 to-purple-500/15 rounded-xl opacity-0 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="hidden sm:flex flex-col leading-tight">
            <span className="font-display text-sm font-bold text-lab-text-primary tracking-tight group-hover:text-lab-cyan transition-colors">
              MOWLEESWARAN G
            </span>
            <span className="font-mono text-[9px] text-lab-cyan font-semibold tracking-[0.14em]">
              {PERSONAL_INFO.roleTag}
            </span>
          </div>
        </a>

        {/* Center: Desktop Navigation Pills */}
        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-0.5 px-2 py-1.5 rounded-full bg-lab-panel/75 border border-lab-border backdrop-blur-xl shadow-inner"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activeSection === item.id;
            const visited = visitedSections.includes(item.id);
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  scrollToSection(item.id);
                }}
                className={cn(
                  'relative px-2.5 xl:px-3 py-1.5 text-xs font-mono transition-colors duration-200 rounded-full flex items-center gap-1.5',
                  isActive
                    ? 'text-sky-600 dark:text-sky-300 font-semibold'
                    : 'text-lab-text-secondary hover:text-lab-text-primary'
                )}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeNavTab"
                    className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500/20 via-indigo-500/20 to-purple-500/20 border border-sky-400/40 shadow-[0_0_16px_-4px_rgba(56,189,248,0.45)] z-0"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{item.label}</span>
                {visited && !isActive && item.id !== 'home' && (
                  <span
                    className="relative z-10 w-1 h-1 rounded-full bg-emerald-400/80"
                    title="Explored"
                  />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right: XP Indicator, Sound, Theme & Resume */}
        <div className="hidden lg:flex items-center gap-2 shrink-0">
          {/* Interactive XP Pill */}
          <button
            onClick={() => {
              soundEngine.playClick();
              setDrawerOpen(true);
            }}
            className="group flex items-center gap-2 px-3 py-1.5 rounded-full bg-lab-panel/85 border border-lab-border hover:border-purple-400/50 transition-all cursor-pointer"
            title="Open Explorer Mission Log"
            aria-label={`Level ${level}, ${xp} XP. Open Explorer Log.`}
          >
            <Sparkles className="w-3.5 h-3.5 shrink-0" style={{ color: levelColor }} />
            <div className="flex flex-col items-start leading-none gap-1">
              <div className="flex items-center gap-1.5 font-mono text-[10px] font-bold">
                <span style={{ color: levelColor }}>LV{level}</span>
                <span className="text-lab-text-primary">{xp} XP</span>
              </div>
              <div className="w-16 h-1 rounded-full bg-lab-bg overflow-hidden">
                <motion.div
                  initial={false}
                  animate={{ width: `${levelProgress}%` }}
                  transition={{ duration: 0.45, ease: 'easeOut' }}
                  className="h-full rounded-full bg-gradient-to-r from-sky-400 via-indigo-400 to-purple-400"
                />
              </div>
            </div>
          </button>

          {/* Sound Toggle */}
          <button
            onClick={toggleSound}
            className={cn(
              'w-9 h-9 rounded-xl border transition-all flex items-center justify-center cursor-pointer',
              soundEnabled
                ? 'bg-sky-500/15 border-sky-400/45 text-lab-cyan shadow-[0_0_16px_-6px_rgba(56,189,248,0.6)]'
                : 'bg-lab-panel/85 border-lab-border text-lab-text-secondary hover:text-lab-cyan hover:border-sky-400/35'
            )}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
            title={soundEnabled ? 'Mute SFX' : 'Enable subtle SFX'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Theme Toggle */}
          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl bg-lab-panel/85 border border-lab-border text-lab-text-secondary hover:text-lab-cyan hover:border-sky-400/35 transition-all flex items-center justify-center cursor-pointer"
            aria-label="Toggle Light and Dark Theme"
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          >
            {theme === 'light' ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-300" />
            )}
          </button>

          {/* Resume CTA */}
          <Button
            variant="primary"
            size="sm"
            icon={Download}
            iconPosition="left"
            onClick={handleResumeClick}
            aria-label="Download Mowleeswaran G Resume (PDF)"
            className="font-mono text-xs rounded-xl"
          >
            Resume
          </Button>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-1.5 lg:hidden shrink-0">
          <button
            onClick={() => {
              soundEngine.playClick();
              setDrawerOpen(true);
            }}
            className="flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-lab-panel/90 border border-lab-border font-mono text-[10px] font-bold text-lab-text-primary cursor-pointer"
            aria-label="Open Explorer Mission Log"
          >
            <Sparkles className="w-3 h-3" style={{ color: levelColor }} />
            <span style={{ color: levelColor }}>LV{level}</span>
            <span className="hidden xs:inline text-lab-text-muted">•</span>
            <span className="hidden xs:inline">{xp}</span>
          </button>

          <button
            onClick={toggleSound}
            className={cn(
              'w-9 h-9 rounded-xl border flex items-center justify-center cursor-pointer',
              soundEnabled
                ? 'bg-sky-500/15 border-sky-400/45 text-lab-cyan'
                : 'bg-lab-panel/90 border-lab-border text-lab-text-secondary'
            )}
            aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          >
            {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          <button
            onClick={toggleTheme}
            className="w-9 h-9 rounded-xl bg-lab-panel/90 border border-lab-border text-lab-text-secondary flex items-center justify-center cursor-pointer"
            aria-label="Toggle Theme"
          >
            {theme === 'light' ? (
              <Sun className="w-4 h-4 text-amber-500" />
            ) : (
              <Moon className="w-4 h-4 text-indigo-300" />
            )}
          </button>

          <IconButton
            icon={mobileMenuOpen ? X : Menu}
            variant="glass"
            size="sm"
            className="w-9 h-9 rounded-xl"
            label="Toggle mobile menu"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          />
        </div>
      </Container>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="lg:hidden border-b border-lab-border bg-lab-bg/95 backdrop-blur-2xl overflow-hidden shadow-2xl"
          >
            <Container className="py-5 flex flex-col gap-4">
              <div className="flex items-center justify-between pb-3 border-b border-lab-border/70">
                <span className="font-mono text-xs text-lab-text-muted">// NAV_CONSOLE</span>
                <Badge variant="purple" size="sm" dot>
                  {explorationPercent}% EXPLORED
                </Badge>
              </div>

              <nav className="grid grid-cols-1 gap-1">
                {NAV_ITEMS.map((item, index) => {
                  const isActive = activeSection === item.id;
                  const visited = visitedSections.includes(item.id);
                  return (
                    <motion.a
                      key={item.id}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.03, duration: 0.2 }}
                      href={`#${item.id}`}
                      onClick={(e) => {
                        e.preventDefault();
                        scrollToSection(item.id);
                      }}
                      className={cn(
                        'flex items-center justify-between px-4 py-2.5 rounded-xl font-mono text-sm transition-all',
                        isActive
                          ? 'bg-gradient-to-r from-sky-500/15 to-purple-500/15 border border-sky-400/40 text-lab-cyan font-semibold'
                          : 'text-lab-text-secondary hover:text-lab-text-primary hover:bg-lab-panel/50'
                      )}
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-[11px] text-lab-text-muted">0{index + 1}.</span>
                        <span>{item.label}</span>
                        {visited && <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                      <ChevronRight
                        className={cn('w-4 h-4', isActive ? 'text-lab-cyan' : 'text-lab-text-muted')}
                      />
                    </motion.a>
                  );
                })}
              </nav>

              <div className="pt-3 border-t border-lab-border/70">
                <Button
                  variant="primary"
                  fullWidth
                  icon={Download}
                  onClick={() => {
                    setMobileMenuOpen(false);
                    handleResumeClick();
                  }}
                  className="font-mono"
                >
                  Download Resume
                </Button>
              </div>
            </Container>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Navbar;

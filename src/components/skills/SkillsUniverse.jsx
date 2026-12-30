import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Code2,
  Layout,
  Server,
  Database,
  Wrench,
  Cloud,
  Sparkles,
} from 'lucide-react';
import { TechIcon } from '../common/TechIcons';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { cn } from '../../utils/cn';

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  'ai-cloud': Cloud,
};

/**
 * Interactive 3D orbital Skills Universe ecosystem.
 * Displays rotating technology icons grouped on tilted neon category orbits.
 * Strictly renders the user's real skills from portfolioData.js.
 */
export const SkillsUniverse = ({
  categories,
  selectedCategory,
  onSelectCategory,
}) => {
  const prefersReducedMotion = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const [rotationDeg, setRotationDeg] = useState(0);
  const [isCompact, setIsCompact] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 640 : false
  );

  useEffect(() => {
    const onResize = () => setIsCompact(window.innerWidth < 640);
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  useEffect(() => {
    if (prefersReducedMotion || paused) return;
    let rafId = null;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!document.hidden) {
        setRotationDeg((prev) => (prev + dt * 9.5) % 360);
      }
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion, paused]);

  const activeObj =
    categories.find((c) => c.id === selectedCategory) || null;

  return (
    <div
      className="relative w-full rounded-3xl glass-panel-premium border border-lab-border overflow-hidden p-5 sm:p-8 mb-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Subtle radial core glow */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(99,102,241,0.14),transparent_65%)] pointer-events-none" />

      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Left / Main: 3D Orbital Ecosystem Stage */}
        <div className="lg:col-span-7 relative h-[300px] sm:h-[360px] flex items-center justify-center overflow-hidden">
          {/* Concentric glowing orbital rings */}
          <div className="absolute w-44 h-44 sm:w-52 sm:h-52 rounded-full border border-sky-400/25 pointer-events-none" />
          <div className="absolute w-64 h-64 sm:w-76 sm:h-76 rounded-full border border-dashed border-indigo-400/30 pointer-events-none" style={{ width: '17rem', height: '17rem' }} />
          <div className="hidden sm:block absolute rounded-full border border-purple-400/20 pointer-events-none" style={{ width: '21.5rem', height: '21.5rem' }} />

          {/* Faint glowing inner cross-axis */}
          <div className="absolute w-52 h-px bg-gradient-to-r from-transparent via-sky-400/25 to-transparent pointer-events-none" />
          <div className="absolute h-52 w-px bg-gradient-to-b from-transparent via-purple-400/25 to-transparent pointer-events-none" />

          {/* Central Dev Core */}
          <motion.button
            type="button"
            onClick={() => onSelectCategory('all')}
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="relative z-20 w-20 h-20 sm:w-24 sm:h-24 rounded-full bg-gradient-to-br from-[#0E1630] via-[#131C3E] to-[#1A133A] border border-sky-400/55 shadow-[0_0_40px_rgba(56,189,248,0.35)] flex flex-col items-center justify-center cursor-pointer transition-all"
            title="Show all skill categories"
          >
            <span className="font-mono text-xs sm:text-sm font-extrabold text-sky-300 tracking-tight">
              &lt;STACK/&gt;
            </span>
            <span className="font-mono text-[9px] text-purple-300 mt-0.5">
              17 SKILLS
            </span>
          </motion.button>

          {/* Orbiting Category Planets */}
          {categories.map((cat, idx) => {
            const Icon = CATEGORY_ICONS[cat.id] || Sparkles;
            const total = categories.length;
            const angleDeg = (idx * (360 / total) + rotationDeg) % 360;
            const rad = (angleDeg * Math.PI) / 180;
            const rx = isCompact ? 108 : 148;
            const ry = isCompact ? 92 : 122;
            const x = Math.cos(rad) * rx;
            const y = Math.sin(rad) * ry;
            const depth = Math.sin(rad); // -1..1
            const scale = 0.84 + (depth + 1) * 0.14;
            const isSelected = selectedCategory === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(isSelected ? 'all' : cat.id)}
                className={cn(
                  'absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center gap-1.5 px-2.5 sm:px-3 py-1.5 rounded-full backdrop-blur-xl border font-mono text-[10px] sm:text-xs font-semibold whitespace-nowrap transition-[border-color,box-shadow,background-color] duration-200 cursor-pointer',
                  isSelected
                    ? 'bg-[#0F1733]/95 text-white z-30'
                    : 'bg-[#0B1024]/85 text-slate-200 hover:text-white'
                )}
                style={{
                  transform: `translate(-50%, -50%) translate3d(${x}px, ${y}px, 0) scale(${
                    isSelected ? 1.12 : scale.toFixed(3)
                  })`,
                  zIndex: isSelected ? 40 : depth > 0 ? 30 : 12,
                  borderColor: isSelected ? cat.hex : `${cat.hex}55`,
                  boxShadow: isSelected
                    ? `0 0 28px ${cat.hex}88`
                    : `0 6px 18px rgba(0,0,0,0.45), 0 0 12px -4px ${cat.hex}66`,
                }}
              >
                <Icon className="w-3.5 h-3.5 shrink-0" style={{ color: cat.hex }} />
                <span>{cat.shortLabel}</span>
              </button>
            );
          })}
        </div>

        {/* Right: Active Orbit Readout */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-lab-cyan flex items-center gap-2">
              <Sparkles className="w-3.5 h-3.5 text-purple-400" />
              {activeObj ? `ORBIT // ${activeObj.title}` : 'ORBIT // ALL SECTORS'}
            </span>
            <span className="font-mono text-[10px] text-lab-text-muted">
              {paused ? 'PAUSED' : 'ORBITING'}
            </span>
          </div>

          <p className="text-xs sm:text-sm text-lab-text-secondary leading-relaxed">
            {activeObj
              ? `Inspecting verified ${activeObj.title.toLowerCase()} capabilities. Click the center core or another planet to switch orbits.`
              : 'Hover to pause the ecosystem or click any orbiting category planet to spotlight its verified technologies below.'}
          </p>

          {/* Animated preview icons of active orbit (or flagship icons) */}
          <div className="flex flex-wrap gap-2">
            {(activeObj
              ? activeObj.skills
              : categories.flatMap((c) => c.skills).slice(0, 10)
            ).map((skill) => (
              <motion.div
                key={skill.name}
                layout
                initial={{ opacity: 0, scale: 0.85 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.22 }}
                className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl bg-lab-panel/90 border border-lab-border hover:border-sky-400/50 transition-colors"
              >
                <TechIcon name={skill.iconKey} className="w-4 h-4 shrink-0" />
                <span className="font-mono text-[11px] font-medium text-lab-text-primary">
                  {skill.name}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Quick Category Pills */}
          <div className="flex flex-wrap gap-1.5 pt-2 border-t border-lab-border/70">
            <button
              type="button"
              onClick={() => onSelectCategory('all')}
              className={cn(
                'px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold border transition-all cursor-pointer',
                selectedCategory === 'all'
                  ? 'bg-sky-500/20 border-sky-400/60 text-sky-300'
                  : 'bg-lab-panel/60 border-lab-border text-lab-text-secondary hover:text-lab-text-primary'
              )}
            >
              All ({categories.reduce((acc, c) => acc + c.skills.length, 0)})
            </button>
            {categories.map((cat) => {
              const active = selectedCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => onSelectCategory(cat.id)}
                  className={cn(
                    'px-2.5 py-1 rounded-full font-mono text-[10px] font-semibold border transition-all cursor-pointer',
                    active
                      ? 'text-white'
                      : 'bg-lab-panel/60 border-lab-border text-lab-text-secondary hover:text-lab-text-primary'
                  )}
                  style={
                    active
                      ? { backgroundColor: `${cat.hex}25`, borderColor: `${cat.hex}88` }
                      : undefined
                  }
                >
                  {cat.shortLabel}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsUniverse;

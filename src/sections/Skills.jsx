import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { TiltCard } from '../components/common/TiltCard';
import { Badge } from '../components/common/Badge';
import { TechIcon } from '../components/common/TechIcons';
import { SkillsUniverse } from '../components/skills/SkillsUniverse';
import { Code2, Layout, Server, Database, Wrench, Cloud } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/portfolioData';
import { useGamification } from '../context/GamificationContext';
import { soundEngine } from '../utils/soundEngine';
import { cn } from '../utils/cn';

const CATEGORY_ICONS = {
  languages: Code2,
  frontend: Layout,
  backend: Server,
  database: Database,
  tools: Wrench,
  'ai-cloud': Cloud,
};

/**
 * Interactive 3D Skills Universe & categorized skill matrix.
 * Preserves all 6 exact categories and 17 real skills without inventing new ones.
 */
export const Skills = React.memo(() => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const { unlockAchievement } = useGamification();

  // Listen for clicks from the Hero orbiting tech icons
  useEffect(() => {
    const onFocusSkill = (e) => {
      const catName = e.detail;
      const found = SKILL_CATEGORIES.find(
        (c) => c.title.toLowerCase() === String(catName).toLowerCase()
      );
      if (found) setSelectedCategory(found.id);
    };
    window.addEventListener('portfolio:focus-skill', onFocusSkill);
    return () => window.removeEventListener('portfolio:focus-skill', onFocusSkill);
  }, []);

  const handleSelectCategory = (id) => {
    soundEngine.playClick();
    setSelectedCategory(id);
    if (id !== 'all') unlockAchievement('tech_explorer');
  };

  const visibleCategories =
    selectedCategory === 'all'
      ? SKILL_CATEGORIES
      : SKILL_CATEGORIES.filter((c) => c.id === selectedCategory);

  return (
    <section id="skills" className="scroll-mt-24 py-10 sm:py-14 relative overflow-hidden">
      <Container>
        <SectionHeading
          tag="// 02. SKILLS_UNIVERSE"
          title="Skills Universe"
          subtitle="Interactive Ecosystem of Verified Languages, Frameworks & Tools"
          description="Explore my real full-stack engineering toolkit across Frontend, Backend, Database, Languages, Tools & DevOps, and AI & Cloud — no artificial progress bars."
        />

        {/* Interactive Orbital Ecosystem */}
        <SkillsUniverse
          categories={SKILL_CATEGORIES}
          selectedCategory={selectedCategory}
          onSelectCategory={handleSelectCategory}
        />

        {/* Animated Skill Cards Grid */}
        <motion.div
          layout
          className={cn(
            'grid gap-5 sm:gap-6',
            visibleCategories.length === 1
              ? 'grid-cols-1 max-w-2xl mx-auto'
              : 'grid-cols-1 md:grid-cols-2 lg:grid-cols-3'
          )}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, index) => {
              const CategoryIcon = CATEGORY_ICONS[category.id] || Code2;
              return (
                <motion.div
                  key={category.id}
                  layout
                  initial={{ opacity: 0, y: 18, scale: 0.96 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.05,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                >
                  <TiltCard glow={category.color} maxTilt={6} className="h-full">
                    <div>
                      <div className="flex items-center justify-between pb-4 mb-4 border-b border-lab-border">
                        <div className="flex items-center gap-3">
                          <div
                            className="w-10 h-10 rounded-xl bg-lab-bg/70 border flex items-center justify-center shadow-sm"
                            style={{ borderColor: `${category.hex}44` }}
                          >
                            <CategoryIcon className={cn('w-4 h-4', category.accentClass)} />
                          </div>
                          <h3 className="font-display text-base font-bold text-lab-text-primary">
                            {category.title}
                          </h3>
                        </div>
                        <Badge variant={category.color} size="sm">
                          {category.skills.length} TECH
                        </Badge>
                      </div>

                      <div className="space-y-2.5">
                        {category.skills.map((skill) => (
                          <motion.div
                            key={skill.name}
                            whileHover={{ x: 4, scale: 1.015 }}
                            transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                            className="group/item p-2.5 rounded-xl bg-lab-bg/55 border border-lab-border hover:border-sky-400/45 hover:bg-lab-panel/90 transition-all duration-200 flex items-center justify-between gap-2"
                          >
                            <div className="flex items-center gap-2.5 min-w-0">
                              <div className="w-7 h-7 rounded-lg bg-lab-panel border border-lab-border/80 flex items-center justify-center shrink-0 transition-transform duration-200 group-hover/item:rotate-6 group-hover/item:scale-110">
                                <TechIcon name={skill.iconKey} className="w-4 h-4" />
                              </div>
                              <span className="font-mono text-xs sm:text-sm font-semibold text-lab-text-primary group-hover/item:text-lab-cyan transition-colors truncate">
                                {skill.name}
                              </span>
                            </div>
                            <span className="font-mono text-[10px] text-lab-text-muted group-hover/item:text-lab-text-secondary transition-colors text-right shrink-0">
                              {skill.level}
                            </span>
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div className="mt-5 pt-3 border-t border-lab-border/60 flex items-center justify-between text-[10px] font-mono text-lab-text-muted">
                      <span className="uppercase tracking-wider">// VERIFIED_STACK</span>
                      <span className={cn('font-semibold', category.accentClass)}>READY</span>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </Container>
    </section>
  );
});

export default Skills;

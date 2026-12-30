import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { TiltCard } from '../components/common/TiltCard';
import { Badge } from '../components/common/Badge';
import {
  Trophy,
  GraduationCap,
  Megaphone,
  Target,
  Compass,
  CheckCircle2,
  Sparkles,
} from 'lucide-react';
import { ACHIEVEMENTS } from '../data/portfolioData';
import { cn } from '../utils/cn';

const ICONS = {
  Trophy,
  GraduationCap,
  Megaphone,
  Target,
  Compass,
};

const RARITY_STYLES = {
  LEGENDARY: 'text-amber-600 dark:text-amber-300 border-amber-400/45 bg-amber-500/15',
  EPIC: 'text-purple-600 dark:text-purple-300 border-purple-400/45 bg-purple-500/15',
  RARE: 'text-sky-600 dark:text-sky-300 border-sky-400/45 bg-sky-500/15',
};

/**
 * Unlockable trophy-style Achievements & Leadership section.
 */
export const Achievements = () => {
  return (
    <section id="achievements" className="scroll-mt-24 py-10 sm:py-14 relative overflow-hidden">
      <Container>
        <SectionHeading
          tag="// 05. TROPHY_VAULT"
          title="Achievements & Leadership"
          subtitle="Hackathon Awards, Student Leadership & Community Impact"
          description="Competitive honors and student leadership milestones unlocked across hackathons, campus communities, and technical initiatives."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = ICONS[item.iconName] || Trophy;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20, scale: 0.96 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard glow={item.badgeColor} maxTilt={7} className="h-full">
                  <div>
                    {/* Badge Medal Header */}
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div className="relative">
                        <div
                          className="w-12 h-12 rounded-2xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6"
                          style={{
                            backgroundColor: `${item.hex}18`,
                            borderColor: `${item.hex}55`,
                            boxShadow: `0 0 22px -6px ${item.hex}90`,
                          }}
                        >
                          <Icon className={cn('w-6 h-6', item.accentClass)} />
                        </div>
                        <span
                          className="absolute -top-1 -right-1 w-3.5 h-3.5 rounded-full bg-emerald-400 border-2 border-lab-panel flex items-center justify-center"
                          title="Unlocked"
                        >
                          <Sparkles className="w-2 h-2 text-slate-950" />
                        </span>
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        <span
                          className={cn(
                            'font-mono text-[9px] font-bold px-2 py-0.5 rounded-full border tracking-widest',
                            RARITY_STYLES[item.rarity] || RARITY_STYLES.RARE
                          )}
                        >
                          {item.rarity}
                        </span>
                        <Badge variant={item.badgeColor} size="sm">
                          {item.badgeText}
                        </Badge>
                      </div>
                    </div>

                    <h3 className="font-display text-lg font-bold text-lab-text-primary mb-2 leading-snug group-hover:text-lab-cyan transition-colors">
                      {item.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-lab-text-secondary leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 pt-3 border-t border-lab-border/60 flex items-center justify-between text-[11px] font-mono">
                    <span className="text-emerald-400 flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      UNLOCKED
                    </span>
                    <span className="text-lab-text-muted">{item.xpValue}</span>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Achievements;

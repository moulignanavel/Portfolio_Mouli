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

const CATEGORY_STYLES = {
  AWARD: 'text-amber-600 dark:text-amber-300 border-amber-400/40 bg-amber-500/10',
  LEADERSHIP: 'text-sky-600 dark:text-sky-300 border-sky-400/40 bg-sky-500/10',
  COMMUNITY: 'text-emerald-600 dark:text-emerald-300 border-emerald-400/40 bg-emerald-500/10',
  ORGANIZER: 'text-purple-600 dark:text-purple-300 border-purple-400/40 bg-purple-500/10',
};

/**
 * Achievements & Leadership section — clean, recruiter-credible presentation
 * highlighting hackathon awards, GDG core leadership, and community roles.
 */
export const Achievements = () => {
  return (
    <section id="achievements" className="scroll-mt-24 py-10 sm:py-14 relative overflow-hidden">
      <Container>
        <SectionHeading
          tag="// 05. ACHIEVEMENTS_&_LEADERSHIP"
          title="Achievements & Leadership"
          subtitle="Hackathon Awards, Student Leadership & Community Impact"
          description="Competitive honors and student leadership milestones across hackathons, campus tech communities, and event operations."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {ACHIEVEMENTS.map((item, index) => {
            const Icon = ICONS[item.iconName] || Trophy;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0.92, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.35,
                  delay: index * 0.05,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard glow={item.badgeColor} maxTilt={5} className="h-full">
                  <div>
                    <div className="flex items-start justify-between gap-2 mb-4">
                      <div
                        className="w-11 h-11 rounded-2xl border flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                        style={{
                          backgroundColor: `${item.hex}18`,
                          borderColor: `${item.hex}45`,
                        }}
                      >
                        <Icon className={cn('w-5 h-5', item.accentClass)} />
                      </div>

                      <div className="flex flex-col items-end gap-1.5">
                        <span
                          className={cn(
                            'font-mono text-[9px] font-bold px-2 py-0.5 rounded-full border tracking-widest',
                            CATEGORY_STYLES[item.categoryTag] || CATEGORY_STYLES.AWARD
                          )}
                        >
                          {item.categoryTag}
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
                    <span className="text-emerald-500 dark:text-emerald-400 flex items-center gap-1.5 font-semibold">
                      <CheckCircle2 className="w-3.5 h-3.5" />
                      VERIFIED
                    </span>
                    <span className="text-lab-text-muted">{item.categoryTag}</span>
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

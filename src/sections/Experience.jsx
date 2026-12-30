import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { TiltCard } from '../components/common/TiltCard';
import { Badge } from '../components/common/Badge';
import {
  Briefcase,
  Calendar,
  ChevronRight,
  ChevronDown,
  Building2,
} from 'lucide-react';
import { INTERNSHIPS } from '../data/portfolioData';
import { soundEngine } from '../utils/soundEngine';
import { cn } from '../utils/cn';

/**
 * Scroll-linked animated Experience Timeline with growing neon progress beam,
 * pulsing milestone markers, and interactive expandable cards.
 */
export const Experience = () => {
  const timelineRef = useRef(null);
  // Keep all internships expanded by default so recruiters can scan every role immediately
  const [collapsedIds, setCollapsedIds] = useState([]);

  const { scrollYProgress } = useScroll({
    target: timelineRef,
    offset: ['start 80%', 'end 60%'],
  });
  const lineScaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  const toggleExpand = (id) => {
    soundEngine.playClick();
    setCollapsedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <section id="experience" className="scroll-mt-24 py-10 sm:py-14 relative overflow-hidden">
      <Container>
        <SectionHeading
          tag="// 04. EXPERIENCE_TIMELINE"
          title="Experience"
          subtitle="Full Stack & Frontend Developer Internships"
          description="Scroll down to trace my developer timeline and click any milestone card to inspect or collapse details."
        />

        <div className="flex items-center gap-2 mb-6 font-mono text-xs sm:text-sm text-lab-cyan font-bold">
          <Briefcase className="w-4 h-4" />
          <span>MISSION_TIMELINE</span>
          <span className="text-lab-border">|</span>
          <span className="text-xs text-lab-text-muted font-normal">
            {INTERNSHIPS.length} VERIFIED INTERNSHIPS
          </span>
        </div>

        {/* Scroll-Animated Vertical Timeline */}
        <div ref={timelineRef} className="relative pl-8 sm:pl-12 ml-2 sm:ml-4 space-y-6 sm:space-y-8">
          {/* Base inactive track */}
          <div className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] bg-lab-border rounded-full" />

          {/* Glowing scroll-driven active progress beam */}
          <motion.div
            style={{ scaleY: lineScaleY, originY: 0 }}
            className="absolute left-[11px] sm:left-[15px] top-2 bottom-2 w-[2px] rounded-full bg-gradient-to-b from-sky-400 via-indigo-400 to-purple-500 shadow-[0_0_16px_rgba(56,189,248,0.85)]"
          />

          {INTERNSHIPS.map((internship, index) => {
            const isExpanded = !collapsedIds.includes(internship.id);
            return (
              <motion.div
                key={internship.id}
                initial={{ opacity: 0.92, x: -12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.42,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className="relative group"
              >
                {/* Animated Milestone Node */}
                <button
                  type="button"
                  onClick={() => toggleExpand(internship.id)}
                  aria-label={`Toggle milestone ${internship.milestoneCode}: ${internship.organization}`}
                  className="absolute -left-[32px] sm:-left-[48px] top-5 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-lab-panel border-2 flex items-center justify-center transition-all duration-300 group-hover:scale-110 cursor-pointer z-10"
                  style={{
                    borderColor: internship.hex,
                    boxShadow: `0 0 18px ${internship.hex}66`,
                  }}
                >
                  <span
                    className="w-2 h-2 sm:w-2.5 sm:h-2.5 rounded-full animate-pulse"
                    style={{ backgroundColor: internship.hex }}
                  />
                </button>

                <TiltCard glow={internship.badgeColor} padding="md" maxTilt={4}>
                  <button
                    type="button"
                    onClick={() => toggleExpand(internship.id)}
                    className="w-full text-left flex flex-col sm:flex-row sm:items-center justify-between gap-3 cursor-pointer"
                    aria-expanded={isExpanded}
                  >
                    <div>
                      <div className="flex items-center gap-2 mb-1">
                        <span
                          className="font-mono text-[10px] font-bold px-2 py-0.5 rounded-full border"
                          style={{
                            color: internship.hex,
                            borderColor: `${internship.hex}50`,
                            backgroundColor: `${internship.hex}15`,
                          }}
                        >
                          {internship.milestoneCode}
                        </span>
                        <Badge variant={internship.badgeColor} size="sm">
                          INTERNSHIP
                        </Badge>
                      </div>
                      <h3 className="font-display text-lg sm:text-xl font-bold text-lab-text-primary group-hover:text-lab-cyan transition-colors">
                        {internship.role}
                      </h3>
                      <div className="flex items-center gap-2 mt-1">
                        <Building2 className={cn('w-3.5 h-3.5', internship.accentClass)} />
                        <span className="text-sm font-semibold font-mono text-lab-cyan">
                          {internship.organization}
                        </span>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 shrink-0">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-lab-bg/70 border border-lab-border text-xs font-mono text-lab-text-secondary">
                        <Calendar className="w-3.5 h-3.5 text-lab-cyan" />
                        <span>{internship.duration}</span>
                      </div>
                      <motion.div
                        animate={{ rotate: isExpanded ? 180 : 0 }}
                        transition={{ duration: 0.2 }}
                        className="w-8 h-8 rounded-xl bg-lab-bg/70 border border-lab-border flex items-center justify-center text-lab-text-secondary"
                      >
                        <ChevronDown className="w-4 h-4" />
                      </motion.div>
                    </div>
                  </button>

                  <AnimatePresence initial={false}>
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.28, ease: 'easeInOut' }}
                        className="overflow-hidden"
                      >
                        <div className="pt-4 mt-4 border-t border-lab-border/70">
                          <div className="space-y-2 mb-5">
                            {internship.responsibilities.map((resp, rIdx) => (
                              <div
                                key={rIdx}
                                className="flex items-start gap-2.5 text-xs sm:text-sm text-lab-text-secondary leading-relaxed"
                              >
                                <ChevronRight
                                  className={cn('w-4 h-4 shrink-0 mt-0.5', internship.accentClass)}
                                />
                                <span>{resp}</span>
                              </div>
                            ))}
                          </div>

                          <div className="pt-3 border-t border-lab-border/60 flex flex-wrap gap-2 items-center">
                            <span className="text-[10px] font-mono text-lab-text-muted mr-1">
                              STACK:
                            </span>
                            {internship.technologies.map((tech) => (
                              <Badge key={tech} variant="outline" size="sm">
                                {tech}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
};

export default Experience;

import React, { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { TiltCard } from '../components/common/TiltCard';
import { Badge } from '../components/common/Badge';
import {
  GraduationCap,
  Calendar,
  Building2,
  Award,
  CheckCircle2,
  BookOpen,
} from 'lucide-react';
import { EDUCATION_HISTORY } from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { cn } from '../utils/cn';

const ICONS = {
  GraduationCap,
  BookOpen,
};

const AnimatedScore = ({ target, decimals = 2, suffix = '' }) => {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: '-40px' });
  const prefersReducedMotion = useReducedMotion();
  const [val, setVal] = useState(prefersReducedMotion ? target : 0);

  useEffect(() => {
    if (!inView) return;
    if (prefersReducedMotion) {
      setVal(target);
      return;
    }

    const start = performance.now();
    const duration = 900;
    let rafId = null;

    const tick = (now) => {
      const p = Math.min(1, (now - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setVal(target * eased);
      if (p < 1) rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [inView, target, prefersReducedMotion]);

  return (
    <span ref={ref}>
      {val.toFixed(decimals)}
      {suffix}
    </span>
  );
};

export const Education = React.memo(() => {
  return (
    <section id="education" className="scroll-mt-24 py-10 sm:py-14 relative overflow-hidden">
      <Container>
        <SectionHeading
          tag="// 07. ACADEMIC_BACKGROUND"
          title="Education"
          subtitle="Academic Qualifications & Performance Metrics"
          description="Formal academic timeline in Information Technology and Higher Secondary Education."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {EDUCATION_HISTORY.map((item, index) => {
            const Icon = ICONS[item.iconName] || GraduationCap;
            const pct = Math.min(100, (item.metricNumeric / item.metricMax) * 100);
            const decimals = item.metricMax === 10 ? 2 : 1;

            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0.92, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 'some' }}
                transition={{
                  duration: 0.4,
                  delay: index * 0.08,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard glow={item.badgeColor} padding="lg" maxTilt={6} className="h-full">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-lab-border">
                      <div
                        className="w-11 h-11 rounded-xl border flex items-center justify-center"
                        style={{
                          backgroundColor: `${item.hex}18`,
                          borderColor: `${item.hex}55`,
                        }}
                      >
                        <Icon className={cn('w-5 h-5', item.accentClass)} />
                      </div>
                      <Badge variant={item.badgeColor} size="sm">
                        {item.badgeText}
                      </Badge>
                    </div>

                    <h3 className="font-display text-xl font-bold text-lab-text-primary mb-2">
                      {item.degree}
                    </h3>

                    <div className="flex items-center gap-2 mb-2">
                      <Building2 className={cn('w-4 h-4 shrink-0', item.accentClass)} />
                      <span className="text-sm font-semibold font-mono text-lab-cyan">
                        {item.institution}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 mb-5 text-xs font-mono text-lab-text-secondary">
                      <Calendar className="w-3.5 h-3.5 text-lab-text-muted" />
                      <span>{item.timeline}</span>
                    </div>

                    {/* Real Academic Score Gauge */}
                    <div className="p-4 rounded-xl bg-lab-bg/65 border border-lab-border/80 mb-5">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-mono text-lab-text-muted uppercase tracking-wider">
                          {item.metricLabel}:
                        </span>
                        <div className="flex items-center gap-2">
                          <Award className={cn('w-4 h-4', item.accentClass)} />
                          <span className={cn('text-base font-extrabold font-mono', item.accentClass)}>
                            <AnimatedScore
                              target={item.metricNumeric}
                              decimals={decimals}
                              suffix={item.metricSuffix}
                            />
                          </span>
                        </div>
                      </div>
                      <div className="h-2 rounded-full bg-lab-panel overflow-hidden border border-lab-border/60">
                        <motion.div
                          initial={{ width: 0 }}
                          whileInView={{ width: `${pct}%` }}
                          viewport={{ once: true }}
                          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
                          className="h-full rounded-full"
                          style={{
                            background: `linear-gradient(90deg, ${item.hex}, #818CF8)`,
                            boxShadow: `0 0 12px ${item.hex}88`,
                          }}
                        />
                      </div>
                    </div>

                    <div className="space-y-2">
                      {item.highlights.map((highlight, hIdx) => (
                        <div
                          key={hIdx}
                          className="flex items-start gap-2.5 text-xs sm:text-sm text-lab-text-secondary leading-relaxed"
                        >
                          <CheckCircle2 className={cn('w-4 h-4 shrink-0 mt-0.5', item.accentClass)} />
                          <span>{highlight}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="mt-6 pt-3 border-t border-lab-border/60 flex items-center justify-between text-[11px] font-mono text-lab-text-muted">
                    <span>ACADEMIC_RECORD</span>
                    <span className={cn('font-semibold', item.accentClass)}>VERIFIED</span>
                  </div>
                </TiltCard>
              </motion.div>
            );
          })}
        </div>
      </Container>
    </section>
  );
});

export default Education;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { TiltCard } from '../components/common/TiltCard';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import { TechIcon } from '../components/common/TechIcons';
import {
  Github,
  ExternalLink,
  CheckCircle2,
  Leaf,
  Building2,
  CalendarCheck,
  Sprout,
  Globe,
  Maximize2,
  X,
  Terminal,
} from 'lucide-react';
import { FEATURED_PROJECTS, PERSONAL_INFO } from '../data/portfolioData';
import { useGamification } from '../context/GamificationContext';
import { soundEngine } from '../utils/soundEngine';
import { cn } from '../utils/cn';

const PROJECT_ICONS = {
  carbontrack: Leaf,
  'agriassist-ai': Sprout,
  'hostel-mgmt': Building2,
  'leave-mgmt': CalendarCheck,
};

const FILTERS = [
  { id: 'all', label: 'All Projects' },
  { id: 'java', label: 'Java + Spring' },
  { id: 'ai', label: 'AI & Cloud' },
  { id: 'mern', label: 'MERN Stack' },
];

export const Projects = React.memo(() => {
  const [activeFilter, setActiveFilter] = useState('all');
  const [selectedProject, setSelectedProject] = useState(null);
  const { unlockAchievement } = useGamification();

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (selectedProject) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [selectedProject]);

  const filtered =
    activeFilter === 'all'
      ? FEATURED_PROJECTS
      : FEATURED_PROJECTS.filter((p) => p.filterGroup === activeFilter);

  const handleOpenDetails = (project) => {
    soundEngine.playClick();
    unlockAchievement('project_scout');
    setSelectedProject(project);
  };

  const handleLiveDemo = (project) => {
    unlockAchievement('project_scout');
    window.open(project.demoUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="projects" className="scroll-mt-24 py-10 sm:py-14 relative overflow-hidden">
      <Container>
        <SectionHeading
          tag="// 03. FEATURED_PROJECTS"
          title="Featured Projects"
          subtitle="Full-Stack Web Applications & AI-Powered Platforms"
          description="Explore CarbonTrack, AgriAssist AI, and my other full-stack engineering builds. Hover cards for 3D depth or inspect any build in detail."
          action={
            <div className="inline-flex flex-wrap items-center gap-1 p-1 rounded-2xl bg-lab-panel/80 border border-lab-border backdrop-blur-xl">
              {FILTERS.map((f) => {
                const isActive = activeFilter === f.id;
                return (
                  <button
                    key={f.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setActiveFilter(f.id);
                    }}
                    className={cn(
                      'relative px-3 py-1.5 rounded-xl font-mono text-[11px] font-semibold transition-colors cursor-pointer whitespace-nowrap',
                      isActive
                        ? 'text-sky-700 dark:text-sky-200'
                        : 'text-lab-text-secondary hover:text-lab-text-primary'
                    )}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="projectFilterPill"
                        className="absolute inset-0 rounded-xl bg-gradient-to-r from-sky-500/25 via-indigo-500/25 to-purple-500/25 border border-sky-400/45"
                        transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      />
                    )}
                    <span className="relative z-10">{f.label}</span>
                  </button>
                );
              })}
            </div>
          }
        />

        {/* 3D Tilt Project Grid */}
        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, index) => {
              const Icon = PROJECT_ICONS[project.id] || Globe;

              return (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0.92, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  transition={{
                    duration: 0.4,
                    delay: index * 0.06,
                    ease: [0.22, 1, 0.36, 1],
                  }}
                  className="h-full"
                >
                  <TiltCard glow={project.badgeColor} padding="md" maxTilt={6} className="h-full">
                    <div>
                      {/* Header Strip */}
                      <div className="flex items-center justify-between gap-2 pb-3 mb-3 border-b border-lab-border font-mono text-xs">
                        <div className="flex items-center gap-2 min-w-0">
                          <div
                            className="w-7 h-7 rounded-lg flex items-center justify-center border shrink-0"
                            style={{
                              backgroundColor: `${project.hex}18`,
                              borderColor: `${project.hex}45`,
                            }}
                          >
                            <Icon className={cn('w-4 h-4', project.accentClass)} />
                          </div>
                          <span className="font-semibold uppercase tracking-wider text-[10px] text-lab-cyan truncate">
                            {project.category}
                          </span>
                        </div>
                        <Badge variant={project.badgeColor} size="sm" dot className="shrink-0">
                          {project.isLocalDemo ? 'LOCAL' : 'LIVE'}
                        </Badge>
                      </div>

                      {/* Title & Subtitle */}
                      <h3 className="font-display text-lg sm:text-xl font-bold text-lab-text-primary mb-1 leading-snug group-hover:text-lab-cyan transition-colors">
                        {project.title}
                      </h3>
                      <p className="text-xs text-lab-text-secondary mb-3.5 leading-relaxed line-clamp-2">
                        {project.subtitle}
                      </p>

                      {/* Browser Showcase Frame with Hover Details Overlay */}
                      <div
                        onClick={() => handleOpenDetails(project)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => {
                          if (e.key === 'Enter' || e.key === ' ') {
                            e.preventDefault();
                            handleOpenDetails(project);
                          }
                        }}
                        aria-label={`Inspect ${project.title} details`}
                        className="group/preview p-2 rounded-xl bg-lab-subtle/90 border border-lab-border/80 mb-4 shadow-inner relative overflow-hidden cursor-pointer"
                      >
                        {/* Browser Chrome */}
                        <div className="flex items-center justify-between pb-1.5 mb-1.5 border-b border-lab-border/60 font-mono text-[10px]">
                          <div className="flex items-center gap-1 shrink-0">
                            <span className="w-2 h-2 rounded-full bg-rose-500/80" />
                            <span className="w-2 h-2 rounded-full bg-amber-500/80" />
                            <span className="w-2 h-2 rounded-full bg-emerald-500/80" />
                          </div>
                          <div className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-lab-panel border border-lab-border/70 text-lab-cyan min-w-0 mx-2">
                            <Globe className="w-2.5 h-2.5 shrink-0" />
                            <span className="truncate text-[9px]">{project.landingPagePreview.url}</span>
                          </div>
                          <span className="text-[9px] text-lab-text-muted hidden sm:inline">
                            {project.isLocalDemo ? 'LOCAL' : '200_OK'}
                          </span>
                        </div>

                        {/* Screenshot + Hover Reveal Overlay */}
                        <div className="relative w-full aspect-[16/9] overflow-hidden rounded-lg bg-lab-panel border border-lab-border/40">
                          <img
                            src={project.landingPagePreview.image}
                            alt={`${project.title} preview screenshot`}
                            loading="lazy"
                            className="w-full h-full object-cover object-top transition-transform duration-500 group-hover/preview:scale-105"
                          />

                          {/* Hover-triggered project metrics & inspect cue */}
                          <div className="absolute inset-0 bg-gradient-to-t from-[#050814]/92 via-[#050814]/55 to-transparent opacity-0 group-hover/preview:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-3">
                            <div className="grid grid-cols-3 gap-1.5 mb-2">
                              {project.landingPagePreview.metrics.map((m) => (
                                <div
                                  key={m.label}
                                  className="px-1.5 py-1 rounded-md bg-white/10 backdrop-blur-md border border-white/15 text-center"
                                >
                                  <span className="block text-[8px] font-mono text-slate-300 truncate">
                                    {m.label}
                                  </span>
                                  <span className={cn('block text-[10px] font-mono font-bold truncate', project.accentClass)}>
                                    {m.value}
                                  </span>
                                </div>
                              ))}
                            </div>
                            <div className="flex items-center justify-center gap-1.5 text-[10px] font-mono font-semibold text-white">
                              <Maximize2 className="w-3 h-3 text-sky-300" />
                              <span>Click to inspect full build dossier</span>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Architecture, Contribution & Outcome (Recruiter-Readable Without Hover) */}
                      <div className="mb-3.5 p-3 rounded-xl bg-lab-bg/60 border border-lab-border/80 space-y-2 text-[11px]">
                        <div>
                          <span className="font-mono text-[9px] uppercase tracking-wider text-lab-cyan font-bold block">
                            Architecture
                          </span>
                          <span className="font-mono text-lab-text-primary leading-snug">
                            {project.architecture}
                          </span>
                        </div>
                        <div className="grid grid-cols-1 gap-1.5 pt-1.5 border-t border-lab-border/60">
                          <div>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-indigo-400 font-bold mr-1.5">
                              Contribution:
                            </span>
                            <span className="text-lab-text-secondary leading-snug">
                              {project.contribution}
                            </span>
                          </div>
                          <div>
                            <span className="font-mono text-[9px] uppercase tracking-wider text-emerald-400 font-bold mr-1.5">
                              Outcome:
                            </span>
                            <span className="text-lab-text-secondary leading-snug">
                              {project.outcome}
                            </span>
                          </div>
                        </div>
                      </div>

                      {/* Key System Features */}
                      <div className="space-y-1.5 mb-4">
                        <span className="text-[10px] font-mono text-lab-text-muted block uppercase tracking-wider">
                          // KEY_FEATURES
                        </span>
                        {project.features.map((feature, featureIdx) => (
                          <div
                            key={featureIdx}
                            className="flex items-start gap-2 text-xs text-lab-text-primary"
                          >
                            <CheckCircle2
                              className={cn('w-3.5 h-3.5 shrink-0 mt-0.5', project.accentClass)}
                            />
                            <span className="leading-snug">{feature}</span>
                          </div>
                        ))}
                      </div>

                      {/* Animated Tech Icon Badges */}
                      <div className="flex flex-wrap gap-1.5 mb-4">
                        {project.techStack.map((tech, techIdx) => {
                          const iconKey = project.techIconKeys?.[techIdx];
                          return (
                            <motion.span
                              key={tech}
                              whileHover={{ y: -2, scale: 1.05 }}
                              className="inline-flex items-center gap-1.5 px-2 py-1 rounded-lg bg-lab-bg/70 border border-lab-border hover:border-sky-400/45 font-mono text-[10px] text-lab-text-secondary hover:text-lab-text-primary transition-colors"
                            >
                              {iconKey && <TechIcon name={iconKey} className="w-3.5 h-3.5 shrink-0" />}
                              <span>{tech}</span>
                            </motion.span>
                          );
                        })}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="pt-3 border-t border-lab-border flex items-center gap-2">
                      <Button
                        variant="primary"
                        size="sm"
                        icon={ExternalLink}
                        iconPosition="right"
                        onClick={() => handleLiveDemo(project)}
                        className="text-xs flex-1 justify-center rounded-xl"
                      >
                        {project.isLocalDemo ? 'Local Preview' : 'Live Preview'}
                      </Button>

                      <Button
                        variant="secondary"
                        size="sm"
                        icon={Github}
                        iconPosition="left"
                        onClick={() =>
                          window.open(project.githubUrl, '_blank', 'noopener,noreferrer')
                        }
                        className="text-xs flex-1 justify-center rounded-xl"
                      >
                        GitHub
                      </Button>

                      <button
                        type="button"
                        onClick={() => handleOpenDetails(project)}
                        aria-label={`Open details modal for ${project.title}`}
                        title="Inspect Details"
                        className="w-9 h-8 rounded-xl bg-lab-bg/70 border border-lab-border hover:border-sky-400/50 text-lab-text-secondary hover:text-lab-cyan flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                      >
                        <Maximize2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </TiltCard>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* View All Projects CTA */}
        <motion.div
          initial={{ opacity: 0.92, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 'some' }}
          className="flex flex-col items-center justify-center text-center p-6 sm:p-8 rounded-3xl glass-panel-premium border border-lab-border"
        >
          <span className="font-mono text-[10px] tracking-[0.2em] text-purple-400 uppercase mb-2 flex items-center gap-1.5">
            <Terminal className="w-3.5 h-3.5" /> // MORE_REPOSITORIES
          </span>
          <h4 className="font-display text-lg font-bold text-lab-text-primary mb-2">
            Interested in exploring more code?
          </h4>
          <p className="text-xs sm:text-sm text-lab-text-secondary mb-5 max-w-lg">
            Visit my GitHub profile for additional full-stack modules, algorithms, and experimental builds.
          </p>
          <Button
            variant="outline"
            size="md"
            icon={Github}
            onClick={() =>
              window.open(PERSONAL_INFO.githubUrl, '_blank', 'noopener,noreferrer')
            }
            className="rounded-xl font-mono"
          >
            View All Projects on GitHub
          </Button>
        </motion.div>
      </Container>

      {/* Interactive Project Dossier Modal */}
      <AnimatePresence>
        {selectedProject && (
          <div className="fixed inset-0 z-[120] flex items-center justify-center p-4 sm:p-6">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedProject(null)}
              className="absolute inset-0 bg-black/70 backdrop-blur-md"
            />
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 12 }}
              transition={{ type: 'spring', stiffness: 320, damping: 28 }}
              role="dialog"
              aria-modal="true"
              aria-label={selectedProject.title}
              className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl glass-panel-premium border border-sky-400/35 shadow-[0_0_60px_-10px_rgba(56,189,248,0.4)] p-5 sm:p-7"
            >
              <div className="flex items-start justify-between gap-4 mb-4">
                <div>
                  <Badge variant={selectedProject.badgeColor} size="sm" dot className="mb-2">
                    {selectedProject.landingPagePreview.statusBadge}
                  </Badge>
                  <h3 className="font-display text-xl sm:text-2xl font-bold text-lab-text-primary">
                    {selectedProject.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-lab-text-secondary mt-1">
                    {selectedProject.subtitle}
                  </p>
                </div>
                <button
                  onClick={() => setSelectedProject(null)}
                  aria-label="Close modal"
                  className="w-9 h-9 rounded-xl bg-lab-panel border border-lab-border hover:border-sky-400/50 text-lab-text-secondary hover:text-lab-cyan flex items-center justify-center shrink-0 cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="rounded-2xl overflow-hidden border border-lab-border mb-5 bg-lab-subtle">
                <img
                  src={selectedProject.landingPagePreview.image}
                  alt={selectedProject.title}
                  className="w-full max-h-72 object-cover object-top"
                />
              </div>

              <div className="grid grid-cols-3 gap-3 mb-5">
                {selectedProject.landingPagePreview.metrics.map((m) => (
                  <div
                    key={m.label}
                    className="p-3 rounded-xl bg-lab-panel/80 border border-lab-border text-center"
                  >
                    <span className="block text-[10px] font-mono text-lab-text-muted uppercase">
                      {m.label}
                    </span>
                    <span className={cn('block text-sm sm:text-base font-mono font-bold mt-0.5', selectedProject.accentClass)}>
                      {m.value}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mb-5 p-4 rounded-2xl bg-lab-panel/75 border border-lab-border space-y-2.5 text-xs sm:text-sm">
                <div>
                  <span className="font-mono text-[10px] uppercase tracking-wider text-lab-cyan font-bold block mb-0.5">
                    // SYSTEM_ARCHITECTURE
                  </span>
                  <span className="font-mono text-lab-text-primary">{selectedProject.architecture}</span>
                </div>
                <div className="pt-2 border-t border-lab-border/60">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-indigo-400 font-bold block mb-0.5">
                    // MY_TECHNICAL_CONTRIBUTION
                  </span>
                  <span className="text-lab-text-secondary">{selectedProject.contribution}</span>
                </div>
                <div className="pt-2 border-t border-lab-border/60">
                  <span className="font-mono text-[10px] uppercase tracking-wider text-emerald-400 font-bold block mb-0.5">
                    // OUTCOME
                  </span>
                  <span className="text-lab-text-secondary">{selectedProject.outcome}</span>
                </div>
              </div>

              <div className="mb-5">
                <h4 className="font-mono text-xs text-lab-cyan uppercase tracking-wider mb-2.5">
                  // SYSTEM_CAPABILITIES
                </h4>
                <div className="space-y-2">
                  {selectedProject.features.map((f, i) => (
                    <div key={i} className="flex items-start gap-2.5 text-sm text-lab-text-primary">
                      <CheckCircle2 className={cn('w-4 h-4 shrink-0 mt-0.5', selectedProject.accentClass)} />
                      <span>{f}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap gap-2 mb-6">
                {selectedProject.techStack.map((tech, idx) => (
                  <span
                    key={tech}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-lab-panel border border-lab-border font-mono text-xs text-lab-text-primary"
                  >
                    {selectedProject.techIconKeys?.[idx] && (
                      <TechIcon name={selectedProject.techIconKeys[idx]} className="w-4 h-4" />
                    )}
                    {tech}
                  </span>
                ))}
              </div>

              {selectedProject.isLocalDemo && (
                <p className="mb-4 px-3 py-2 rounded-xl bg-amber-500/10 border border-amber-400/30 text-xs font-mono text-amber-300">
                  Note: This project preview runs on a local development server (localhost:5180). View the source code on GitHub for setup instructions.
                </p>
              )}

              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="primary"
                  size="md"
                  icon={ExternalLink}
                  iconPosition="right"
                  onClick={() => handleLiveDemo(selectedProject)}
                  className="flex-1 rounded-xl"
                >
                  {selectedProject.isLocalDemo ? 'Open Local Preview' : 'Open Live Preview'}
                </Button>
                <Button
                  variant="secondary"
                  size="md"
                  icon={Github}
                  onClick={() =>
                    window.open(selectedProject.githubUrl, '_blank', 'noopener,noreferrer')
                  }
                  className="flex-1 rounded-xl"
                >
                  View GitHub Repository
                </Button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
});

export default Projects;

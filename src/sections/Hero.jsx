import React, { useState, useEffect, useRef, Suspense, lazy, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../components/common/Container';
import { Badge } from '../components/common/Badge';
import { IconButton } from '../components/common/IconButton';
import { MagneticButton } from '../components/common/MagneticButton';
import { GlassCard } from '../components/common/GlassCard';
import { TechIcon } from '../components/common/TechIcons';
import { HeroFallbackCore } from '../components/three/HeroFallbackCore';
import {
  Github,
  Linkedin,
  Mail,
  ArrowRight,
  Code2,
  Cpu,
  CheckCircle2,
  Copy,
  Check,
  Download,
  Orbit,
  Briefcase,
  FolderGit2,
  Award,
  GraduationCap,
} from 'lucide-react';
import {
  PERSONAL_INFO,
  HERO_ORBIT_TECHS,
  FEATURED_PROJECTS,
  INTERNSHIPS,
  CERTIFICATIONS,
} from '../data/portfolioData';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { useGamification } from '../context/GamificationContext';
import { soundEngine } from '../utils/soundEngine';
import { cn } from '../utils/cn';

// Lazy-load heavy Three.js 3D orbital core chunk
const HeroUniverse3D = lazy(() =>
  import('../components/three/HeroUniverse3D').then((m) => ({ default: m.HeroUniverse3D }))
);

const JAVA_SNIPPET_RAW = `@RestController
@RequestMapping("/api/v1/developer")
public class DeveloperService {

  @Autowired
  private FullStackEngine engine;

  @GetMapping("/profile")
  public ResponseEntity<Profile> getCapabilities() {
    return ResponseEntity.ok(
      Profile.builder()
        .name("Mowleeswaran G")
        .stack("Java, Spring Boot, React, MySQL")
        .status("BUILDING_SCALABLE_APPS")
        .build()
    );
  }
}`;

/**
 * Hero typing effect for cycling developer roles.
 */
const useTypingRoles = (roles, disabled = false) => {
  const [roleIndex, setRoleIndex] = useState(0);
  const [displayText, setDisplayText] = useState(disabled ? roles[0] : '');
  const [isDeleting, setIsDeleting] = useState(false);

  useEffect(() => {
    if (disabled) {
      setDisplayText(roles[0]);
      return;
    }

    const currentRole = roles[roleIndex];
    let timer;

    if (!isDeleting && displayText === currentRole) {
      timer = setTimeout(() => setIsDeleting(true), 1900);
    } else if (isDeleting && displayText === '') {
      setIsDeleting(false);
      setRoleIndex((prev) => (prev + 1) % roles.length);
    } else {
      const speed = isDeleting ? 34 : 62;
      timer = setTimeout(() => {
        setDisplayText(
          isDeleting
            ? currentRole.slice(0, displayText.length - 1)
            : currentRole.slice(0, displayText.length + 1)
        );
      }, speed);
    }

    return () => clearTimeout(timer);
  }, [displayText, isDeleting, roleIndex, roles, disabled]);

  return displayText;
};

/**
 * 3D-projected floating crisp technology orbs orbiting the central developer object.
 * Dynamically scales size, opacity, and z-index so icons pass smoothly in front & behind.
 */
const OrbitingTechIcons = ({ pausedId, setPausedId, onSelectTech, prefersReducedMotion }) => {
  const itemRefs = useRef([]);
  const stageRef = useRef(null);
  const angleRef = useRef(0);
  const isHoveredRef = useRef(false);

  useEffect(() => {
    isHoveredRef.current = Boolean(pausedId);
  }, [pausedId]);

  useEffect(() => {
    const positionItems = (baseAngle) => {
      const stage = stageRef.current;
      if (!stage) return;
      const w = stage.clientWidth;
      const h = stage.clientHeight;
      const cx = w / 2;
      const cy = h / 2;
      const baseRx = Math.min(w * 0.41, 200);
      const baseRy = Math.min(h * 0.25, 118);

      const orbitParams = [
        { rx: baseRx * 0.94, ry: baseRy * 0.72, tilt: -0.26, speed: 0.55 },
        { rx: baseRx * 1.02, ry: baseRy * 0.88, tilt: 0.28, speed: -0.44 },
        { rx: baseRx * 1.08, ry: baseRy * 0.64, tilt: -0.05, speed: 0.36 },
      ];

      HERO_ORBIT_TECHS.forEach((tech, idx) => {
        const el = itemRefs.current[idx];
        if (!el) return;
        const cfg = orbitParams[tech.orbit] || orbitParams[0];
        const theta = baseAngle * cfg.speed + tech.angleOffset;

        const lx = Math.cos(theta) * cfg.rx;
        const ly = Math.sin(theta) * cfg.ry;
        const zDepth = Math.sin(theta); // -1 back to +1 front

        const rx = lx * Math.cos(cfg.tilt) - ly * Math.sin(cfg.tilt);
        const ry = lx * Math.sin(cfg.tilt) + ly * Math.cos(cfg.tilt);

        const scale = 0.78 + (zDepth + 1) * 0.16; // 0.78..1.10
        const opacity = 0.62 + (zDepth + 1) * 0.19; // 0.62..1.0
        const zIndex = zDepth > 0 ? 30 : 10;

        el.style.transform = `translate3d(${cx + rx}px, ${cy + ry}px, 0) translate(-50%, -50%) scale(${scale.toFixed(3)})`;
        el.style.opacity = opacity.toFixed(3);
        el.style.zIndex = String(zIndex);
      });
    };

    positionItems(0.65);

    if (prefersReducedMotion) {
      const onResize = () => positionItems(0.65);
      window.addEventListener('resize', onResize, { passive: true });
      return () => window.removeEventListener('resize', onResize);
    }

    let rafId = null;
    let last = performance.now();

    const tick = (now) => {
      const dt = Math.min((now - last) / 1000, 0.05);
      last = now;
      if (!document.hidden && !isHoveredRef.current) {
        angleRef.current += dt * 0.85;
      }
      positionItems(angleRef.current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <div ref={stageRef} className="absolute inset-0 pointer-events-none">
      {HERO_ORBIT_TECHS.map((tech, idx) => {
        const isPaused = pausedId === tech.id;
        return (
          <div
            key={tech.id}
            ref={(el) => {
              itemRefs.current[idx] = el;
            }}
            className="absolute top-0 left-0 pointer-events-auto will-change-transform"
          >
            <button
              type="button"
              onMouseEnter={() => {
                setPausedId(tech.id);
                soundEngine.playHover();
              }}
              onMouseLeave={() => setPausedId(null)}
              onFocus={() => setPausedId(tech.id)}
              onBlur={() => setPausedId(null)}
              onClick={() => onSelectTech(tech)}
              aria-label={`${tech.name} — ${tech.tagline}. Click to explore skills.`}
              className="group relative rounded-2xl bg-[#0B1124]/88 backdrop-blur-xl border flex items-center justify-center transition-all duration-200 cursor-pointer focus-visible:outline-none"
              style={{
                width: '3rem',
                height: '3rem',
                borderColor: isPaused ? tech.color : 'rgba(148,163,184,0.28)',
                boxShadow: isPaused
                  ? `0 0 28px ${tech.glow}, inset 0 0 12px ${tech.glow}`
                  : `0 6px 20px rgba(0,0,0,0.45), 0 0 14px -4px ${tech.glow}`,
                color: tech.color,
              }}
            >
              <TechIcon name={tech.iconKey} className="w-6 h-6 transition-transform duration-200 group-hover:scale-110" />

              {/* Tooltip */}
              <AnimatePresence>
                {isPaused && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.92 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 4, scale: 0.92 }}
                    transition={{ duration: 0.16 }}
                    className="absolute -top-12 left-1/2 -translate-x-1/2 whitespace-nowrap px-2.5 py-1 rounded-lg bg-[#090E1E]/95 border border-white/15 shadow-xl pointer-events-none"
                  >
                    <div className="font-mono text-[10px] font-bold text-white leading-tight text-center">
                      {tech.name}
                    </div>
                    <div className="font-mono text-[9px] text-sky-300/90 leading-tight text-center">
                      {tech.tagline}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </button>
          </div>
        );
      })}
    </div>
  );
};

export const Hero = React.memo(() => {
  const prefersReducedMotion = useReducedMotion();
  const { unlockAchievement } = useGamification();

  const [viewMode, setViewMode] = useState('orbit'); // 'orbit' | 'ide'
  const [webglFailed, setWebglFailed] = useState(false);
  const [copied, setCopied] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [pausedTechId, setPausedTechId] = useState(null);
  const [activeSpotlight, setActiveSpotlight] = useState({ x: 50, y: 50 });

  const pointerRef = useRef({ x: 0, y: 0 });
  const typedRole = useTypingRoles(
    PERSONAL_INFO.roles.slice(1),
    prefersReducedMotion
  );

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PERSONAL_INFO.email);
    } catch {
      // Fallback ignored silently
    }
    setCopiedEmail(true);
    unlockAchievement('signal_sender');
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const handleWebGLError = useCallback(() => {
    setWebglFailed(true);
  }, []);

  const handleHeroMouseMove = (e) => {
    if (prefersReducedMotion) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    pointerRef.current.x = nx;
    pointerRef.current.y = ny;
    setActiveSpotlight({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
    });
  };

  const handleCopySnippet = async () => {
    try {
      await navigator.clipboard.writeText(JAVA_SNIPPET_RAW);
    } catch {
      // Fallback ignored silently if clipboard blocked
    }
    setCopied(true);
    unlockAchievement('code_inspector');
    setTimeout(() => setCopied(false), 2000);
  };

  const handleScrollToProjects = (e) => {
    e.preventDefault();
    const projectsElem = document.getElementById('projects');
    if (projectsElem) projectsElem.scrollIntoView({ behavior: 'smooth' });
  };

  const handleResumeDownload = () => {
    unlockAchievement('resume_collector');
    window.open(PERSONAL_INFO.resumeUrl, '_blank', 'noopener,noreferrer');
  };

  const handleSelectTech = (tech) => {
    soundEngine.playClick();
    unlockAchievement('tech_explorer');
    const skillsEl = document.getElementById('skills');
    if (skillsEl) {
      skillsEl.scrollIntoView({ behavior: 'smooth' });
    }
    window.dispatchEvent(new CustomEvent('portfolio:focus-skill', { detail: tech.category }));
  };

  return (
    <section
      id="home"
      onMouseMove={handleHeroMouseMove}
      className="relative min-h-[calc(100vh-5.5rem)] flex items-center justify-center py-6 sm:py-10 overflow-hidden"
    >
      {/* Interactive Mouse-Follow Radial Aura */}
      <div
        className="absolute inset-0 pointer-events-none opacity-65 transition-[background] duration-200 hidden sm:block"
        style={{
          background: `radial-gradient(560px circle at ${activeSpotlight.x}% ${activeSpotlight.y}%, rgba(99, 102, 241, 0.14), rgba(56, 189, 248, 0.06) 40%, transparent 72%)`,
        }}
        aria-hidden="true"
      />

      <Container className="relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Instant Clear Developer Identity */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0.96, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 flex flex-col items-start text-left"
          >
            {/* Status Chips */}
            <div className="flex flex-wrap items-center gap-2 mb-4">
              <Badge variant="emerald" size="md" dot dotPulse>
                Open to Internships &amp; Full-Time Roles
              </Badge>
              <Badge variant="outline" size="sm" icon={Cpu}>
                B.Tech IT • {PERSONAL_INFO.graduationYear}
              </Badge>
            </div>

            {/* Name */}
            <h1 className="font-display text-3xl sm:text-5xl xl:text-6xl font-bold tracking-tight text-lab-text-primary leading-[1.08] mb-2">
              Hi, I&apos;m{' '}
              <span className="animate-gradient-text inline-block">
                {PERSONAL_INFO.name}
              </span>
            </h1>

            {/* Immediate Static Professional Role (Visible in < 1s) */}
            <h2 className="font-display text-xl sm:text-2xl lg:text-3xl font-bold text-lab-text-primary leading-tight mb-2">
              {PERSONAL_INFO.primaryRole}
            </h2>

            {/* Subtle Secondary Typing Focus Line */}
            <div className="min-h-[1.75rem] flex items-center gap-2 mb-4">
              <span className="font-mono text-xs sm:text-sm text-lab-cyan font-medium">
                Focus: {typedRole}
              </span>
              <span className="inline-block w-1.5 h-4 bg-sky-400/80 animate-blink shrink-0" />
            </div>

            {/* Value Statement */}
            <p className="text-sm sm:text-base text-lab-text-secondary leading-relaxed max-w-xl mb-6">
              Final-year Information Technology student (<span className="font-mono font-semibold text-lab-text-primary">CGPA 8.81</span>) building scalable{' '}
              <span className="text-lab-text-primary font-medium">Java Spring Boot</span> backends,
              responsive <span className="text-lab-text-primary font-medium">React.js</span> interfaces,
              secure REST APIs, and MySQL-backed web applications.
            </p>

            {/* Primary CTAs */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-6">
              <MagneticButton
                variant="primary"
                size="lg"
                icon={Download}
                iconPosition="left"
                onClick={handleResumeDownload}
                aria-label="Download Mowleeswaran G Resume (PDF)"
                className="w-full sm:w-auto font-mono text-sm rounded-xl"
                wrapperClassName="w-full sm:w-auto"
              >
                Download Resume (PDF)
              </MagneticButton>

              <MagneticButton
                variant="secondary"
                size="lg"
                icon={ArrowRight}
                iconPosition="right"
                onClick={handleScrollToProjects}
                className="w-full sm:w-auto font-mono text-sm rounded-xl"
                wrapperClassName="w-full sm:w-auto"
              >
                Explore Projects
              </MagneticButton>
            </div>

            {/* Direct Contact Strip: GitHub, LinkedIn, Email & One-Click Copy */}
            <div className="flex flex-wrap items-center gap-2.5 pt-4 border-t border-lab-border w-full">
              <IconButton
                icon={Github}
                label="GitHub Profile"
                variant="outline"
                size="md"
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
              />
              <IconButton
                icon={Linkedin}
                label="LinkedIn Profile"
                variant="outline"
                size="md"
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
              />
              <IconButton
                icon={Mail}
                label={`Email ${PERSONAL_INFO.email}`}
                variant="outline"
                size="md"
                href={`mailto:${PERSONAL_INFO.email}`}
              />
              <button
                type="button"
                onClick={handleCopyEmail}
                className="inline-flex items-center gap-2 px-3 py-2 rounded-lab border border-lab-border bg-lab-panel/70 hover:border-sky-400/50 text-xs font-mono text-lab-text-secondary hover:text-lab-cyan transition-colors cursor-pointer"
                aria-label="Copy email address"
              >
                {copiedEmail ? (
                  <>
                    <Check className="w-3.5 h-3.5 text-emerald-400" />
                    <span className="text-emerald-400">Copied</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    <span className="truncate max-w-[190px] sm:max-w-none">{PERSONAL_INFO.email}</span>
                  </>
                )}
              </button>
            </div>
          </motion.div>

          {/* Right Column: Interactive 3D Orbital Core + Switchable DeveloperService.java IDE */}
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-6 w-full flex flex-col items-center"
          >
            {/* Mode Switcher Pill */}
            <div className="inline-flex items-center gap-1 p-1 rounded-full bg-lab-panel/85 border border-lab-border backdrop-blur-xl mb-3 shadow-lg">
              {[
                { id: 'orbit', label: '3D Universe', icon: Orbit },
                { id: 'ide', label: 'DeveloperService.java', icon: Code2 },
              ].map((tab) => {
                const TabIcon = tab.icon;
                const active = viewMode === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => {
                      soundEngine.playClick();
                      setViewMode(tab.id);
                    }}
                    className={cn(
                      'relative px-3.5 py-1.5 rounded-full text-[11px] font-mono font-semibold flex items-center gap-1.5 transition-colors cursor-pointer',
                      active ? 'text-sky-700 dark:text-sky-200' : 'text-lab-text-secondary hover:text-lab-text-primary'
                    )}
                  >
                    {active && (
                      <motion.span
                        layoutId="heroViewSwitch"
                        className="absolute inset-0 rounded-full bg-gradient-to-r from-sky-500/25 via-indigo-500/25 to-purple-500/25 border border-sky-400/45"
                        transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      />
                    )}
                    <TabIcon className="w-3.5 h-3.5 relative z-10" />
                    <span className="relative z-10">{tab.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Main Showcase Stage */}
            <div className="relative w-full h-[330px] sm:h-[400px] lg:h-[430px] flex items-center justify-center">
              <AnimatePresence mode="wait">
                {viewMode === 'orbit' ? (
                  <motion.div
                    key="orbit-stage"
                    initial={{ opacity: 0, scale: 0.94 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.3 }}
                    className="relative w-full h-full flex items-center justify-center"
                  >
                    {/* Soft glowing cosmic backdrop halo */}
                    <div className="absolute w-60 h-60 sm:w-80 sm:h-80 rounded-full bg-gradient-to-tr from-sky-500/18 via-indigo-500/15 to-purple-500/22 blur-3xl pointer-events-none" />

                    {/* Decorative faint SVG orbital dashed track */}
                    <svg
                      viewBox="0 0 500 500"
                      className="absolute inset-0 w-full h-full pointer-events-none opacity-35"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="orbitRingGrad" x1="0" y1="0" x2="1" y2="1">
                          <stop offset="0%" stopColor="#38BDF8" />
                          <stop offset="50%" stopColor="#818CF8" />
                          <stop offset="100%" stopColor="#A855F7" />
                        </linearGradient>
                      </defs>
                      <circle
                        cx="250"
                        cy="250"
                        r="210"
                        fill="none"
                        stroke="url(#orbitRingGrad)"
                        strokeWidth="0.9"
                        strokeDasharray="6 10"
                      />
                    </svg>

                    {/* Lazy-loaded Three.js 3D Core (or graceful CSS fallback) */}
                    <div className="relative w-full h-full z-20">
                      {!webglFailed && !prefersReducedMotion ? (
                        <Suspense fallback={<HeroFallbackCore />}>
                          <HeroUniverse3D
                            onWebGLError={handleWebGLError}
                            pointerRef={pointerRef}
                          />
                        </Suspense>
                      ) : (
                        <HeroFallbackCore />
                      )}
                    </div>

                    {/* 6 Crisp Floating Orbiting Tech Icons (Java, Spring Boot, React, JS, MySQL, GitHub) */}
                    <OrbitingTechIcons
                      pausedId={pausedTechId}
                      setPausedId={setPausedTechId}
                      onSelectTech={handleSelectTech}
                      prefersReducedMotion={prefersReducedMotion}
                    />

                    {/* Subtle hint pill */}
                    <div className="absolute bottom-1 left-1/2 -translate-x-1/2 z-40 px-3 py-1 rounded-full bg-lab-panel/75 border border-lab-border backdrop-blur-md text-[10px] font-mono text-lab-text-secondary whitespace-nowrap">
                      <span>Hover or click orbiting tech icons</span>
                    </div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="ide-stage"
                    initial={{ opacity: 0, y: 12, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: -12, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    className="w-full max-w-lg"
                  >
                    <GlassCard
                      glow="cyan"
                      padding="none"
                      hoverEffect={false}
                      className="shadow-[0_0_40px_-10px_rgba(56,189,248,0.3)] border-sky-400/30"
                    >
                      <div className="flex items-center justify-between px-4 py-3 bg-lab-panel/95 border-b border-lab-border">
                        <div className="flex items-center gap-2">
                          <div className="w-3 h-3 rounded-full bg-rose-500/80" />
                          <div className="w-3 h-3 rounded-full bg-amber-500/80" />
                          <div className="w-3 h-3 rounded-full bg-emerald-500/80" />
                        </div>
                        <div className="flex items-center gap-2 px-3 py-1 rounded-md bg-lab-bg border border-lab-border text-xs font-mono text-lab-cyan">
                          <Code2 className="w-3.5 h-3.5" />
                          <span>DeveloperService.java</span>
                        </div>
                        <button
                          onClick={handleCopySnippet}
                          className="p-1.5 rounded-md text-lab-text-muted hover:text-lab-cyan hover:bg-lab-bg/60 transition-colors cursor-pointer"
                          aria-label="Copy Code Snippet"
                          title="Copy snippet (+35 XP)"
                        >
                          {copied ? (
                            <Check className="w-4 h-4 text-emerald-400" />
                          ) : (
                            <Copy className="w-4 h-4" />
                          )}
                        </button>
                      </div>

                      <div className="p-4 sm:p-5 font-mono text-[11px] sm:text-xs leading-relaxed overflow-x-auto bg-[#070B18] text-slate-200">
                        <div className="space-y-0.5">
                          <div className="text-slate-500">// Java Full Stack Developer Blueprint</div>
                          <div><span className="text-purple-400">@RestController</span></div>
                          <div>
                            <span className="text-purple-400">@RequestMapping</span>
                            <span className="text-emerald-400">(&quot;/api/v1/developer&quot;)</span>
                          </div>
                          <div>
                            <span className="text-sky-400">public class </span>
                            <span className="text-amber-300">DeveloperService </span>
                            <span className="text-sky-400 font-bold">&#123;</span>
                          </div>
                          <div className="pl-4 pt-1"><span className="text-purple-400">@Autowired</span></div>
                          <div className="pl-4">
                            <span className="text-sky-400">private </span>
                            <span className="text-indigo-300">FullStackEngine </span>
                            <span>engine;</span>
                          </div>
                          <div className="pl-4 pt-2">
                            <span className="text-purple-400">@GetMapping</span>
                            <span className="text-emerald-400">(&quot;/profile&quot;)</span>
                          </div>
                          <div className="pl-4">
                            <span className="text-sky-400">public </span>
                            <span className="text-amber-300">ResponseEntity</span>
                            &lt;<span className="text-indigo-300">Profile</span>&gt;{' '}
                            <span className="text-blue-300">getCapabilities</span>() &#123;
                          </div>
                          <div className="pl-8">
                            <span className="text-sky-400">return </span>
                            ResponseEntity.<span className="text-blue-300">ok</span>(
                          </div>
                          <div className="pl-12">
                            <span className="text-indigo-300">Profile</span>.<span className="text-blue-300">builder</span>()
                          </div>
                          <div className="pl-16">.name(<span className="text-emerald-400">&quot;{PERSONAL_INFO.name}&quot;</span>)</div>
                          <div className="pl-16">.stack(<span className="text-emerald-400">&quot;Java, Spring Boot, React, MySQL&quot;</span>)</div>
                          <div className="pl-16">.status(<span className="text-emerald-400">&quot;BUILDING_SCALABLE_APPS&quot;</span>)</div>
                          <div className="pl-16">.build()</div>
                          <div className="pl-8">);</div>
                          <div className="pl-4">&#125;</div>
                          <div>
                            <span className="text-sky-400 font-bold">&#125;</span>
                            <span className="inline-block w-2 h-3.5 ml-1 bg-sky-400 animate-blink align-middle" />
                          </div>
                        </div>
                      </div>

                      <div className="px-4 py-2.5 bg-lab-panel/95 border-t border-lab-border flex items-center justify-between text-[11px] font-mono">
                        <div className="flex items-center gap-2 text-emerald-400">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>SPRING_BOOT // RUNNING</span>
                        </div>
                        <div className="flex items-center gap-3 text-lab-text-muted">
                          <span>UTF-8</span>
                          <span className="text-lab-cyan">PORT: 8080</span>
                        </div>
                      </div>
                    </GlassCard>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Compact Tech Architecture Strip */}
            <div className="grid grid-cols-3 gap-2.5 w-full max-w-md mt-3">
              {[
                { label: 'BACKEND', value: 'Java 21', color: 'text-amber-400', border: 'hover:border-amber-400/50' },
                { label: 'FRAMEWORK', value: 'Spring Boot', color: 'text-emerald-400', border: 'hover:border-emerald-400/50' },
                { label: 'FRONTEND', value: 'React + Vite', color: 'text-sky-400', border: 'hover:border-sky-400/50' },
              ].map((pill) => (
                <div
                  key={pill.label}
                  className={cn(
                    'p-2 rounded-xl bg-lab-panel/75 backdrop-blur-md border border-lab-border text-center transition-all hover:-translate-y-0.5',
                    pill.border
                  )}
                >
                  <span className="text-[9px] font-mono text-lab-text-muted block tracking-wider">
                    {pill.label}
                  </span>
                  <span className={cn('text-xs font-mono font-bold', pill.color)}>
                    {pill.value}
                  </span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
        {/* Recruiter 30-Second At-a-Glance Snapshot */}
        <div className="mt-10 pt-6 border-t border-lab-border/70 grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
          {[
            {
              href: '#experience',
              icon: Briefcase,
              value: `${INTERNSHIPS.length}`,
              label: 'Developer Internships',
              sub: 'Infosys • SkillSync • IBM',
              color: 'text-emerald-400',
            },
            {
              href: '#projects',
              icon: FolderGit2,
              value: `${FEATURED_PROJECTS.length}`,
              label: 'Full-Stack & AI Builds',
              sub: '3 Deployed Live',
              color: 'text-sky-400',
            },
            {
              href: '#certifications',
              icon: Award,
              value: `${CERTIFICATIONS.length}`,
              label: 'Verified Certifications',
              sub: 'Infosys • Google • Azure',
              color: 'text-amber-400',
            },
            {
              href: '#education',
              icon: GraduationCap,
              value: '8.81',
              label: 'B.Tech IT CGPA',
              sub: 'Class of 2027',
              color: 'text-indigo-400',
            },
          ].map((item) => {
            const ItemIcon = item.icon;
            return (
              <a
                key={item.label}
                href={item.href}
                className="group p-3.5 sm:p-4 rounded-2xl glass-panel border border-lab-border hover:border-sky-400/45 transition-all flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-xl bg-lab-bg/70 border border-lab-border flex items-center justify-center shrink-0 group-hover:scale-105 transition-transform">
                  <ItemIcon className={cn('w-4 h-4', item.color)} />
                </div>
                <div className="min-w-0">
                  <div className="flex items-baseline gap-1.5">
                    <span className={cn('font-display text-lg sm:text-xl font-bold', item.color)}>
                      {item.value}
                    </span>
                    <span className="font-mono text-[11px] font-semibold text-lab-text-primary truncate">
                      {item.label}
                    </span>
                  </div>
                  <span className="font-mono text-[10px] text-lab-text-muted block truncate">
                    {item.sub}
                  </span>
                </div>
              </a>
            );
          })}
        </div>
      </Container>
    </section>
  );
});

export default Hero;

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../common/Container';
import { Badge } from '../common/Badge';
import { IconButton } from '../common/IconButton';
import {
  Terminal,
  Github,
  Linkedin,
  Mail,
  ArrowUp,
  Sparkles,
  Download,
} from 'lucide-react';
import { PERSONAL_INFO } from '../../data/portfolioData';

const NAV_LINKS = [
  { name: 'Home', href: '#home' },
  { name: 'About', href: '#about' },
  { name: 'Skills', href: '#skills' },
  { name: 'Projects', href: '#projects' },
  { name: 'Experience', href: '#experience' },
  { name: 'Achievements', href: '#achievements' },
  { name: 'Certifications', href: '#certifications' },
  { name: 'Education', href: '#education' },
  { name: 'Contact', href: '#contact' },
];

/**
 * Futuristic footer preserving all links, verified personal profiles, and dynamic year.
 */
export const Footer = () => {
  const currentYear = new Date().getFullYear();

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-lab-subtle/85 backdrop-blur-xl border-t border-lab-border text-lab-text-secondary pt-16 pb-10 overflow-hidden">
      {/* Top gradient divider glow */}
      <div className="absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-sky-400/60 to-transparent" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-28 bg-gradient-to-b from-indigo-500/12 to-transparent blur-3xl pointer-events-none" />

      <Container>
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-lab-border/70">
          {/* Brand Column */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-lab-panel border border-sky-400/35 flex items-center justify-center text-lab-cyan font-mono text-sm font-bold shadow-[0_0_20px_-6px_rgba(56,189,248,0.45)]">
                {PERSONAL_INFO.shortTag}
              </div>
              <div>
                <span className="font-display text-base font-bold text-lab-text-primary tracking-tight block">
                  {PERSONAL_INFO.name}
                </span>
                <span className="font-mono text-xs text-lab-cyan font-semibold block">
                  {PERSONAL_INFO.primaryRole}
                </span>
              </div>
            </div>

            <p className="text-xs sm:text-sm text-lab-text-secondary leading-relaxed max-w-sm">
              Passionate IT undergraduate specializing in Java enterprise backends, Spring Boot microservices, and modern React frontend architectures.
            </p>

            <div className="flex flex-wrap items-center gap-2 pt-1">
              <Badge variant="emerald" size="sm" dot>
                SYSTEM_ONLINE
              </Badge>
              <Badge variant="purple" size="sm">
                CLASS_OF_{PERSONAL_INFO.graduationYear}
              </Badge>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-4">
            <h4 className="font-mono text-xs font-bold text-lab-text-primary uppercase tracking-wider mb-4 flex items-center gap-2">
              <Terminal className="w-3.5 h-3.5 text-lab-cyan" /> // NAVIGATION
            </h4>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-1.5 text-xs font-mono">
              {NAV_LINKS.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    className="text-lab-text-muted hover:text-lab-cyan transition-colors flex items-center gap-1.5 py-1"
                  >
                    <span className="text-indigo-400">&gt;</span>
                    <span>{link.name}</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Connect & Scroll Top */}
          <div className="md:col-span-3 flex flex-col justify-between items-start md:items-end space-y-6">
            <div>
              <h4 className="font-mono text-xs font-bold text-lab-text-primary uppercase tracking-wider mb-4 md:text-right">
                // CONNECT
              </h4>
              <div className="flex items-center gap-2.5">
                <IconButton
                  icon={Github}
                  label="GitHub Profile"
                  href={PERSONAL_INFO.githubUrl}
                  target="_blank"
                />
                <IconButton
                  icon={Linkedin}
                  label="LinkedIn Profile"
                  href={PERSONAL_INFO.linkedinUrl}
                  target="_blank"
                />
                <IconButton
                  icon={Mail}
                  label="Send Direct Email"
                  href={`mailto:${PERSONAL_INFO.email}`}
                />
                <IconButton
                  icon={Download}
                  label="Download Resume (PDF)"
                  href={PERSONAL_INFO.resumeUrl}
                  target="_blank"
                />
              </div>
            </div>

            <motion.button
              onClick={scrollToTop}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.95 }}
              className="group flex items-center gap-2 px-4 py-2 rounded-xl bg-lab-panel border border-lab-border hover:border-sky-400/50 hover:shadow-[0_0_20px_-6px_rgba(56,189,248,0.45)] text-xs font-mono text-lab-text-secondary hover:text-lab-cyan transition-all cursor-pointer"
            >
              <span>BACK_TO_TOP</span>
              <ArrowUp className="w-3.5 h-3.5 text-lab-cyan transition-transform duration-200 group-hover:-translate-y-0.5" />
            </motion.button>
          </div>
        </div>

        {/* Bottom Copyright Row */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-lab-text-muted text-center sm:text-left">
          <div>
            &copy; {currentYear} <span className="text-lab-text-primary font-bold">{PERSONAL_INFO.name}</span>. All rights reserved.
          </div>
          <div className="flex items-center gap-1.5">
            <span>Built with React, Three.js, Framer Motion & Tailwind CSS</span>
            <Sparkles className="w-3.5 h-3.5 text-purple-400" />
          </div>
        </div>
      </Container>
    </footer>
  );
};

export default Footer;

import React from 'react';
import { motion } from 'framer-motion';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { TiltCard } from '../components/common/TiltCard';
import { Badge } from '../components/common/Badge';
import { Button } from '../components/common/Button';
import {
  Award,
  ExternalLink,
  Calendar,
  Building2,
  ShieldCheck,
  FileCheck,
  Sparkles,
} from 'lucide-react';
import { CERTIFICATIONS } from '../data/portfolioData';
import { useGamification } from '../context/GamificationContext';
import { cn } from '../utils/cn';

const ICONS = {
  ShieldCheck,
  Award,
  Sparkles,
  FileCheck,
};

/**
 * Verified Certification Vault with 3D tilt, glowing credential seals,
 * and direct Google Drive credential verification links.
 */
export const Certifications = React.memo(() => {
  const { unlockAchievement } = useGamification();

  const handleOpenCredential = (url) => {
    unlockAchievement('credential_verifier');
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="certifications" className="scroll-mt-24 py-10 sm:py-14 relative overflow-hidden">
      <Container>
        <SectionHeading
          tag="// 06. CREDENTIAL_VAULT"
          title="Certifications & Credentials"
          subtitle="Verified Courses, Enterprise Badges & Technical Credentials"
          description="Industry-recognized certifications validating Java full-stack engineering, DSA, Python, AI, and cloud fundamentals."
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
          {CERTIFICATIONS.map((cert, index) => {
            const CertIcon = ICONS[cert.iconName] || Award;

            return (
              <motion.div
                key={cert.id}
                initial={{ opacity: 0, y: 18, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{
                  duration: 0.38,
                  delay: index * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
              >
                <TiltCard glow={cert.badgeColor} padding="md" maxTilt={6} className="h-full">
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4 pb-3 border-b border-lab-border">
                      <div className="flex items-center gap-3 min-w-0">
                        <div
                          className="w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 transition-transform duration-300 group-hover:scale-110"
                          style={{
                            backgroundColor: `${cert.hex}18`,
                            borderColor: `${cert.hex}55`,
                            boxShadow: `0 0 20px -6px ${cert.hex}85`,
                          }}
                        >
                          <CertIcon className={cn('w-5 h-5', cert.accentClass)} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5 text-xs font-mono text-lab-cyan font-semibold truncate">
                            <Building2 className="w-3.5 h-3.5 shrink-0" />
                            <span className="truncate">{cert.issuer}</span>
                          </div>
                          <span className="text-[10px] font-mono text-lab-text-muted tracking-wider">
                            VERIFIED_ISSUER
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 px-2.5 py-1 rounded-xl bg-lab-bg/70 border border-lab-border text-xs font-mono text-lab-text-secondary shrink-0">
                        <Calendar className="w-3.5 h-3.5 text-lab-cyan" />
                        <span>{cert.date}</span>
                      </div>
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-lab-text-primary mb-5 leading-snug group-hover:text-lab-cyan transition-colors">
                      {cert.title}
                    </h3>
                  </div>

                  <div className="pt-3 border-t border-lab-border/60 flex flex-col xs:flex-row xs:items-center justify-between gap-2.5">
                    <Badge variant={cert.badgeColor} size="sm" dot className="self-start xs:self-auto">
                      VERIFIED_CREDENTIAL
                    </Badge>

                    <Button
                      variant="outline"
                      size="sm"
                      icon={ExternalLink}
                      iconPosition="right"
                      onClick={() => handleOpenCredential(cert.credentialUrl)}
                      className="text-xs rounded-xl self-stretch xs:self-auto justify-center"
                    >
                      View Certificate
                    </Button>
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

export default Certifications;

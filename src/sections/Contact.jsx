import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Container } from '../components/common/Container';
import { SectionHeading } from '../components/common/SectionHeading';
import { GlassCard } from '../components/common/GlassCard';
import { TiltCard } from '../components/common/TiltCard';
import { Badge } from '../components/common/Badge';
import { MagneticButton } from '../components/common/MagneticButton';
import { IconButton } from '../components/common/IconButton';
import {
  Mail,
  Linkedin,
  Github,
  Send,
  Check,
  Copy,
  MessageSquare,
  User,
  AtSign,
  ExternalLink,
  FileText,
} from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { useGamification } from '../context/GamificationContext';

/**
 * Contact Section Component preserving 100% of Web3Forms integration,
 * honeypot spam check, clipboard copy, and real social links.
 */
export const Contact = () => {
  const { unlockAchievement } = useGamification();
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formState, setFormState] = useState({ name: '', email: '', message: '', botcheck: false });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleCopyEmail = (e) => {
    e.stopPropagation();
    navigator.clipboard?.writeText?.(PERSONAL_INFO.email);
    setCopiedEmail(true);
    unlockAchievement('signal_sender');
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setErrorMessage('');
    setSubmitted(false);

    if (formState.botcheck) return;

    const name = formState.name.trim();
    const email = formState.email.trim();
    const message = formState.message.trim();

    if (!name || !email || !message) {
      setErrorMessage('Please fill in all required fields (Name, Email, and Message).');
      return;
    }

    const accessKey = import.meta.env.VITE_WEB3FORMS_ACCESS_KEY;
    if (!accessKey) {
      setErrorMessage(
        'Web3Forms access key is missing. Please set VITE_WEB3FORMS_ACCESS_KEY in your .env file.'
      );
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          access_key: accessKey,
          name,
          email,
          message,
          botcheck: false,
          subject: `New Portfolio Message from ${name}`,
        }),
      });

      const data = await response.json();

      if (data.success) {
        setSubmitted(true);
        unlockAchievement('signal_sender');
        setFormState({ name: '', email: '', message: '', botcheck: false });
        setTimeout(() => setSubmitted(false), 5000);
      } else {
        setErrorMessage(data.message || 'Failed to send message via Web3Forms.');
      }
    } catch (err) {
      console.error('Contact form submission error:', err);
      setErrorMessage('Network error occurred while submitting to Web3Forms.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="scroll-mt-24 py-10 sm:py-14 relative overflow-hidden">
      <Container>
        <SectionHeading
          tag="// 08. COMMS_CONSOLE"
          title="Let's Connect"
          subtitle="Have an opportunity, project, or idea? I'd love to hear from you."
        />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Direct Contact Channels */}
          <motion.div
            className="lg:col-span-5 space-y-4"
            initial={{ opacity: 0.92, x: -12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard glow="emerald" padding="md">
              <div className="flex items-center gap-3">
                <div className="w-2.5 h-2.5 rounded-full bg-emerald-400 animate-pulse shadow-[0_0_10px_rgba(52,211,153,0.9)] shrink-0" />
                <span className="font-mono text-xs text-emerald-400 font-bold tracking-wider uppercase">
                  {PERSONAL_INFO.availabilityText}
                </span>
              </div>
            </GlassCard>

            {/* Email Card */}
            <TiltCard glow="cyan" padding="sm" maxTilt={5}>
              <div
                onClick={() => window.open(`mailto:${PERSONAL_INFO.email}`)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') window.open(`mailto:${PERSONAL_INFO.email}`);
                }}
                className="flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-lab-bg/70 border border-sky-400/35 flex items-center justify-center text-lab-cyan shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-mono text-lab-text-muted uppercase tracking-wider">
                      DIRECT_EMAIL
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-lab-text-primary group-hover:text-lab-cyan transition-colors break-all">
                      {PERSONAL_INFO.email}
                    </span>
                  </div>
                </div>
                <IconButton
                  icon={copiedEmail ? Check : Copy}
                  label="Copy Email"
                  onClick={handleCopyEmail}
                  className={
                    copiedEmail
                      ? 'text-emerald-400 border-emerald-500/40 bg-emerald-500/10 shrink-0'
                      : 'bg-lab-bg/70 shrink-0'
                  }
                />
              </div>
            </TiltCard>

            {/* LinkedIn Card */}
            <TiltCard glow="indigo" padding="sm" maxTilt={5}>
              <a
                href={PERSONAL_INFO.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-lab-bg/70 border border-indigo-400/35 flex items-center justify-center text-indigo-400 shrink-0">
                    <Linkedin className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-mono text-lab-text-muted uppercase tracking-wider">
                      LINKEDIN
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-lab-text-primary group-hover:text-indigo-300 transition-colors truncate block">
                      mowleeswaran-g-12053b299
                    </span>
                  </div>
                </div>
                <div className="w-9 h-9 rounded-xl bg-lab-bg/70 border border-lab-border flex items-center justify-center text-lab-text-muted group-hover:text-indigo-300 group-hover:border-indigo-400/45 transition-all shrink-0">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </a>
            </TiltCard>

            {/* GitHub Card */}
            <TiltCard glow="purple" padding="sm" maxTilt={5}>
              <a
                href={PERSONAL_INFO.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-lab-bg/70 border border-purple-400/35 flex items-center justify-center text-purple-400 shrink-0">
                    <Github className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-mono text-lab-text-muted uppercase tracking-wider">
                      GITHUB
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-lab-text-primary group-hover:text-purple-300 transition-colors truncate block">
                      moulignanavel
                    </span>
                  </div>
                </div>
                <div className="w-9 h-9 rounded-xl bg-lab-bg/70 border border-lab-border flex items-center justify-center text-lab-text-muted group-hover:text-purple-300 group-hover:border-purple-400/45 transition-all shrink-0">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </a>
            </TiltCard>

            {/* ATS Resume Card */}
            <TiltCard glow="emerald" padding="sm" maxTilt={5}>
              <a
                href={PERSONAL_INFO.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => unlockAchievement('resume_collector')}
                className="flex items-center justify-between gap-3"
                aria-label="Open ATS-friendly Resume PDF"
              >
                <div className="flex items-center gap-3.5 min-w-0">
                  <div className="w-10 h-10 rounded-xl bg-lab-bg/70 border border-emerald-400/35 flex items-center justify-center text-emerald-400 shrink-0">
                    <FileText className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <span className="block text-[10px] font-mono text-lab-text-muted uppercase tracking-wider">
                      ATS_RESUME_PDF
                    </span>
                    <span className="font-mono text-xs sm:text-sm font-semibold text-lab-text-primary group-hover:text-emerald-400 transition-colors truncate block">
                      Mowleeswaran_G_Resume.pdf
                    </span>
                  </div>
                </div>
                <div className="w-9 h-9 rounded-xl bg-lab-bg/70 border border-lab-border flex items-center justify-center text-lab-text-muted group-hover:text-emerald-400 group-hover:border-emerald-400/45 transition-all shrink-0">
                  <ExternalLink className="w-4 h-4" />
                </div>
              </a>
            </TiltCard>
          </motion.div>

          {/* Right Column: Interactive Web3Forms Console */}
          <motion.div
            className="lg:col-span-7"
            initial={{ opacity: 0.92, x: 12 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 'some' }}
            transition={{ duration: 0.4, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          >
            <GlassCard glow="cyan" padding="lg" hoverEffect={false}>
              <div className="flex items-center justify-between pb-4 mb-6 border-b border-lab-border">
                <div className="flex items-center gap-2.5">
                  <MessageSquare className="w-4 h-4 text-lab-cyan" />
                  <h3 className="font-display text-base sm:text-lg font-bold text-lab-text-primary">
                    Send a Direct Message
                  </h3>
                </div>
                <Badge variant="cyan" size="sm" dot>
                  WEB3FORMS
                </Badge>
              </div>

              <AnimatePresence>
                {submitted && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mb-5 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/35 text-emerald-400 text-xs font-mono flex items-center gap-3"
                  >
                    <Check className="w-5 h-5 shrink-0" />
                    <div>
                      <span className="font-bold block">MESSAGE_SENT_SUCCESSFULLY</span>
                      <span>Thank you for reaching out! Your message has been sent directly to my inbox.</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <AnimatePresence>
                {errorMessage && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0 }}
                    className="mb-5 p-4 rounded-xl bg-rose-500/10 border border-rose-500/35 text-rose-400 text-xs font-mono flex items-center gap-3"
                  >
                    <div className="w-5 h-5 rounded-full bg-rose-500/20 flex items-center justify-center shrink-0 font-bold">
                      !
                    </div>
                    <div>
                      <span className="font-bold block">SUBMISSION_ERROR</span>
                      <span>{errorMessage}</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>

              <form onSubmit={handleSubmit} className="space-y-5">
                <input
                  type="checkbox"
                  name="botcheck"
                  tabIndex="-1"
                  autoComplete="off"
                  className="hidden"
                  style={{ display: 'none' }}
                  checked={Boolean(formState.botcheck)}
                  onChange={(e) => setFormState({ ...formState, botcheck: e.target.checked })}
                />

                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-mono text-lab-text-secondary uppercase tracking-wider mb-2"
                  >
                    Your Name <span className="text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-lab-text-muted">
                      <User className="w-4 h-4" />
                    </div>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      placeholder="e.g. Alex Morgan"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-lab-bg/70 border border-lab-border focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 text-sm text-lab-text-primary placeholder:text-lab-text-muted transition-all font-sans outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-mono text-lab-text-secondary uppercase tracking-wider mb-2"
                  >
                    Your Email Address <span className="text-rose-400">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-lab-text-muted">
                      <AtSign className="w-4 h-4" />
                    </div>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      placeholder="alex.morgan@company.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="w-full pl-10 pr-4 py-3 rounded-xl bg-lab-bg/70 border border-lab-border focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 text-sm text-lab-text-primary placeholder:text-lab-text-muted transition-all font-sans outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-mono text-lab-text-secondary uppercase tracking-wider mb-2"
                  >
                    Message <span className="text-rose-400">*</span>
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    rows={5}
                    placeholder="Write your message here..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="w-full p-3.5 rounded-xl bg-lab-bg/70 border border-lab-border focus:border-sky-400 focus:ring-2 focus:ring-sky-400/25 text-sm text-lab-text-primary placeholder:text-lab-text-muted transition-all font-sans outline-none resize-none"
                  />
                </div>

                <MagneticButton
                  type="submit"
                  variant="primary"
                  size="lg"
                  disabled={isSubmitting}
                  loading={isSubmitting}
                  icon={Send}
                  iconPosition="right"
                  strength={0.14}
                  wrapperClassName="w-full block pt-1"
                  className="w-full justify-center rounded-xl font-mono"
                >
                  {isSubmitting ? 'Sending Message...' : 'Send Message'}
                </MagneticButton>
              </form>
            </GlassCard>
          </motion.div>
        </div>
      </Container>
    </section>
  );
};

export default Contact;

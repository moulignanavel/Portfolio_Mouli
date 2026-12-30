import React from 'react';
import { motion, MotionConfig } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import CustomCursor from '../common/CustomCursor';
import CosmicBackground from '../common/CosmicBackground';
import ScrollProgressBar from '../common/ScrollProgressBar';
import GamificationHUD from '../gamification/GamificationHUD';
import { GamificationProvider } from '../../context/GamificationContext';

/**
 * BaseLayout wrapper — renders portfolio content immediately with zero blocking splash screen
 * so recruiters and hiring managers see the developer profile in < 1 second.
 */
export const BaseLayout = ({ children }) => {
  return (
    <MotionConfig reducedMotion="user">
      <GamificationProvider>
        <div className="min-h-screen bg-lab-bg text-lab-text-primary flex flex-col relative overflow-x-hidden selection:bg-indigo-500/35 selection:text-lab-text-primary">
          {/* Subtle Interactive Cursor Accent */}
          <CustomCursor />

          {/* Top Scroll Progress Rail */}
          <ScrollProgressBar />

          {/* Subtle Ambient Nebula & Particle Backdrop */}
          <CosmicBackground />

          {/* Sticky Navigation */}
          <Navbar />

          {/* Optional, Non-Intrusive Explorer HUD & Drawer */}
          <GamificationHUD />

          {/* Main Content Area — Immediate Visibility */}
          <motion.main
            initial={{ opacity: 0.96 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.25 }}
            className="flex-1 relative z-10 pt-20 sm:pt-24 pb-8 sm:pb-12"
          >
            {children}
          </motion.main>

          {/* Footer */}
          <Footer />
        </div>
      </GamificationProvider>
    </MotionConfig>
  );
};

export default BaseLayout;

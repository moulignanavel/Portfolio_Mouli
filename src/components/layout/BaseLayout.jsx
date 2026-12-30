import React from 'react';
import { motion, MotionConfig } from 'framer-motion';
import Navbar from './Navbar';
import Footer from './Footer';
import CustomCursor from '../common/CustomCursor';
import CosmicBackground from '../common/CosmicBackground';
import ScrollProgressBar from '../common/ScrollProgressBar';
import LoadingScreen from '../common/LoadingScreen';
import GamificationHUD from '../gamification/GamificationHUD';
import { GamificationProvider } from '../../context/GamificationContext';

/**
 * BaseLayout wrapper providing the futuristic developer universe backdrop,
 * loading screen, scroll progress rail, gamification system, sticky navbar,
 * main content area, footer, and custom cursor.
 */
export const BaseLayout = ({ children }) => {
  return (
    <MotionConfig reducedMotion="user">
      <GamificationProvider>
        <div className="min-h-screen bg-lab-bg text-lab-text-primary flex flex-col relative overflow-x-hidden selection:bg-indigo-500/35 selection:text-lab-text-primary">
          {/* Futuristic One-Time Boot Screen */}
          <LoadingScreen />

          {/* Interactive Custom Cursor */}
          <CustomCursor />

          {/* Top Scroll Progress Rail */}
          <ScrollProgressBar />

          {/* Cosmic Nebula & Particle Constellation Backdrop */}
          <CosmicBackground />

          {/* Sticky Gamified Navigation */}
          <Navbar />

          {/* Non-Intrusive XP Toasts, Level-Up Banner & Mission Log Drawer */}
          <GamificationHUD />

          {/* Main Content Area */}
          <motion.main
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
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

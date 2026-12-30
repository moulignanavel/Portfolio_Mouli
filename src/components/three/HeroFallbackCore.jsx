import React from 'react';

/**
 * Lightweight pure-CSS holographic orbital core used while Three.js lazy-loads,
 * when prefers-reduced-motion is enabled, or when WebGL is unavailable.
 */
export const HeroFallbackCore = () => {
  return (
    <div className="relative w-full h-full flex items-center justify-center pointer-events-none select-none" aria-hidden="true">
      {/* Glow nebula */}
      <div className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full bg-gradient-to-tr from-sky-500/30 via-indigo-500/25 to-purple-500/30 blur-3xl animate-pulse-glow" />

      {/* Outer tilted rings */}
      <div className="absolute w-64 h-64 sm:w-80 sm:h-80 rounded-full border border-sky-400/35 [transform:rotateX(68deg)_rotateZ(12deg)] animate-spin-slow" />
      <div className="absolute w-56 h-56 sm:w-72 sm:h-72 rounded-full border border-purple-400/35 [transform:rotateX(65deg)_rotateY(35deg)] animate-spin-reverse-slow" />
      <div className="absolute w-44 h-44 sm:w-56 sm:h-56 rounded-full border border-indigo-400/40 [transform:rotateX(70deg)_rotateY(-28deg)]" />

      {/* Central Developer Core */}
      <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-gradient-to-br from-sky-500/25 via-indigo-600/30 to-purple-600/30 border border-sky-300/45 shadow-[0_0_50px_rgba(56,189,248,0.42)] backdrop-blur-md flex flex-col items-center justify-center animate-float">
        <span className="font-mono text-2xl sm:text-3xl font-extrabold text-sky-200 tracking-tighter">
          &lt;/&gt;
        </span>
        <span className="font-mono text-[9px] text-purple-200/90 tracking-[0.22em] mt-1">
          CORE
        </span>
      </div>
    </div>
  );
};

export default HeroFallbackCore;

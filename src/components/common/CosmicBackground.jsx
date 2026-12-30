import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../../hooks/useReducedMotion';

/**
 * Lightweight, GPU-friendly cosmic starfield & constellation particle canvas.
 * Adapts to dark/light mode, reacts gently to pointer parallax,
 * pauses when tab is hidden, and disables motion when reduced-motion is preferred.
 */
export const CosmicBackground = React.memo(() => {
  const canvasRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: true });
    if (!ctx) return;

    let rafId = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);
    const pointer = { x: width * 0.5, y: height * 0.35, targetX: width * 0.5, targetY: height * 0.35 };

    const particleCount = width < 640 ? 20 : width < 1024 ? 32 : 46;
    const particles = Array.from({ length: particleCount }, (_, i) => {
      const palette = ['#38BDF8', '#818CF8', '#A855F7', '#22D3EE', '#34D399'];
      return {
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.16,
        vy: (Math.random() - 0.5) * 0.16,
        radius: 0.8 + Math.random() * 1.5,
        color: palette[i % palette.length],
        alpha: 0.14 + Math.random() * 0.28,
        depth: 0.2 + Math.random() * 0.65,
        phase: Math.random() * Math.PI * 2,
      };
    });

    const resize = () => {
      width = window.innerWidth;
      height = window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();

    const drawFrame = (time = 0) => {
      const isLight = document.documentElement.classList.contains('light');
      ctx.clearRect(0, 0, width, height);

      pointer.x += (pointer.targetX - pointer.x) * 0.04;
      pointer.y += (pointer.targetY - pointer.y) * 0.04;
      const offsetX = (pointer.x / width - 0.5) * 26;
      const offsetY = (pointer.y / height - 0.5) * 26;

      // Subtle connecting lines between close particles
      const maxDist = width < 640 ? 95 : 130;
      const maxDistSq = maxDist * maxDist;

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        if (!prefersReducedMotion) {
          p.x += p.vx;
          p.y += p.vy;
          if (p.x < -10) p.x = width + 10;
          if (p.x > width + 10) p.x = -10;
          if (p.y < -10) p.y = height + 10;
          if (p.y > height + 10) p.y = -10;
        }
        p._rx = p.x + offsetX * p.depth;
        p._ry = p.y + offsetY * p.depth;
      }

      ctx.lineWidth = 0.7;
      for (let i = 0; i < particles.length; i++) {
        const a = particles[i];
        for (let j = i + 1; j < particles.length; j++) {
          const b = particles[j];
          const dx = a._rx - b._rx;
          const dy = a._ry - b._ry;
          const distSq = dx * dx + dy * dy;
          if (distSq < maxDistSq) {
            const alpha = (1 - Math.sqrt(distSq) / maxDist) * (isLight ? 0.06 : 0.085);
            ctx.strokeStyle = isLight
              ? `rgba(2, 132, 199, ${alpha})`
              : `rgba(129, 140, 248, ${alpha})`;
            ctx.beginPath();
            ctx.moveTo(a._rx, a._ry);
            ctx.lineTo(b._rx, b._ry);
            ctx.stroke();
          }
        }
      }

      // Draw star nodes with subtle twinkle
      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];
        const twinkle = prefersReducedMotion ? 1 : 0.78 + 0.22 * Math.sin(time * 0.0018 + p.phase);
        ctx.globalAlpha = p.alpha * twinkle * (isLight ? 0.35 : 0.9);
        ctx.fillStyle = isLight ? '#0284C7' : p.color;
        ctx.beginPath();
        ctx.arc(p._rx, p._ry, p.radius, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    };

    const loop = (time) => {
      if (!document.hidden) {
        drawFrame(time);
      }
      rafId = requestAnimationFrame(loop);
    };

    const onPointerMove = (e) => {
      pointer.targetX = e.clientX;
      pointer.targetY = e.clientY;
    };

    window.addEventListener('resize', resize, { passive: true });
    if (!prefersReducedMotion) {
      window.addEventListener('pointermove', onPointerMove, { passive: true });
      rafId = requestAnimationFrame(loop);
    } else {
      drawFrame(0);
    }

    return () => {
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onPointerMove);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [prefersReducedMotion]);

  return (
    <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden" aria-hidden="true">
      {/* Animated cosmic nebula aurora gradients */}
      <div className="cosmic-orb cosmic-orb-1" />
      <div className="cosmic-orb cosmic-orb-2" />
      <div className="cosmic-orb cosmic-orb-3" />

      {/* Crisp subtle technical grid overlay */}
      <div className="absolute inset-0 bg-lab-grid opacity-55" />

      {/* Particle constellation canvas */}
      <canvas ref={canvasRef} className="absolute inset-0 w-full h-full" />
    </div>
  );
});

export default CosmicBackground;

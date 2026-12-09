import React, { useEffect, useRef } from 'react';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface Petal {
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  rotation: number;
  vRot: number;
  swayPhase: number;
  swaySpeed: number;
  opacity: number;
  color: string;
  isBokeh: boolean;
}

const PETAL_COLORS = [
  'rgba(250, 220, 229, 0.85)',
  'rgba(232, 169, 190, 0.72)',
  'rgba(244, 199, 214, 0.78)',
  'rgba(183, 110, 121, 0.42)',
];

const BOKEH_COLORS = [
  'rgba(229, 201, 170, 0.35)',
  'rgba(255, 255, 255, 0.42)',
  'rgba(250, 220, 229, 0.38)',
];

/**
 * Floating rose petals & soft glowing bokeh particles rendered on a single
 * fixed background canvas. Pauses automatically when tab is hidden and
 * respects prefers-reduced-motion.
 */
export const FloatingPetals: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let animationFrameId: number | null = null;
    let width = window.innerWidth;
    let height = window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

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

    const isMobile = width < 768;
    const baseCount = isMobile ? 16 : 30;
    const petals: Petal[] = [];

    const createPetal = (spawnAtTop: boolean, burst = false): Petal => {
      const isBokeh = !burst && Math.random() < 0.28;
      return {
        x: Math.random() * width,
        y: spawnAtTop ? -20 - Math.random() * 60 : Math.random() * height,
        vx: (Math.random() - 0.5) * (burst ? 1.8 : 0.45),
        vy: isBokeh ? -(0.2 + Math.random() * 0.35) : 0.55 + Math.random() * (burst ? 1.5 : 0.9),
        size: isBokeh ? 3 + Math.random() * 8 : 6 + Math.random() * 7,
        rotation: Math.random() * Math.PI * 2,
        vRot: (Math.random() - 0.5) * 0.025,
        swayPhase: Math.random() * Math.PI * 2,
        swaySpeed: 0.015 + Math.random() * 0.02,
        opacity: isBokeh ? 0.25 + Math.random() * 0.35 : 0.45 + Math.random() * 0.4,
        color: isBokeh
          ? BOKEH_COLORS[Math.floor(Math.random() * BOKEH_COLORS.length)]
          : PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
        isBokeh,
      };
    };

    for (let i = 0; i < baseCount; i++) {
      petals.push(createPetal(false));
    }

    const handleBurst = (event: Event) => {
      const custom = event as CustomEvent<{ amount?: number }>;
      const count = Math.min(custom.detail?.amount ?? 12, isMobile ? 10 : 18);
      for (let i = 0; i < count; i++) {
        petals.push(createPetal(true, true));
      }
      // Trim excess petals gracefully
      if (petals.length > baseCount + 28) {
        petals.splice(0, petals.length - (baseCount + 28));
      }
    };

    window.addEventListener('petal-burst', handleBurst);
    window.addEventListener('resize', resize);

    const drawPetalShape = (p: Petal) => {
      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;

      if (p.isBokeh) {
        const grad = ctx.createRadialGradient(0, 0, 0, 0, 0, p.size);
        grad.addColorStop(0, p.color);
        grad.addColorStop(1, 'rgba(255,255,255,0)');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(0, 0, p.size, 0, Math.PI * 2);
        ctx.fill();
      } else {
        ctx.fillStyle = p.color;
        ctx.beginPath();
        const s = p.size;
        ctx.moveTo(0, -s);
        ctx.bezierCurveTo(s * 0.9, -s * 0.7, s * 0.95, s * 0.45, 0, s);
        ctx.bezierCurveTo(-s * 0.85, s * 0.45, -s * 0.75, -s * 0.65, 0, -s);
        ctx.fill();
      }

      ctx.restore();
    };

    const tick = () => {
      if (document.hidden) {
        animationFrameId = requestAnimationFrame(tick);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      for (let i = petals.length - 1; i >= 0; i--) {
        const p = petals[i];
        p.swayPhase += p.swaySpeed;
        p.x += p.vx + Math.sin(p.swayPhase) * 0.45;
        p.y += p.vy;
        p.rotation += p.vRot;

        drawPetalShape(p);

        if (p.isBokeh && p.y < -30) {
          p.y = height + 20;
          p.x = Math.random() * width;
        } else if (!p.isBokeh && p.y > height + 30) {
          if (petals.length > baseCount) {
            petals.splice(i, 1);
          } else {
            p.y = -20;
            p.x = Math.random() * width;
          }
        }
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    animationFrameId = requestAnimationFrame(tick);

    return () => {
      if (animationFrameId !== null) cancelAnimationFrame(animationFrameId);
      window.removeEventListener('petal-burst', handleBurst);
      window.removeEventListener('resize', resize);
    };
  }, [reducedMotion]);

  if (reducedMotion) return null;

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="fixed inset-0 w-full h-full z-10 pointer-events-none"
    />
  );
};

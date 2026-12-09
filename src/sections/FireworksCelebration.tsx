import React, { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { SafeImage } from '../components/SafeImage';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface FireworksCelebrationProps {
  surpriseTriggerCount: number;
}

interface FireworkParticle {
  x: number;
  y: number;
  prevX: number;
  prevY: number;
  vx: number;
  vy: number;
  alpha: number;
  decay: number;
  size: number;
  color: string;
}

const FIREWORK_COLORS = ['#FADCE5', '#FFFFFF', '#E5C9AA', '#E8A9BE', '#FFDCE8'];

/**
 * Chapter 10 — Happy Second Anniversary Finale
 * Deep romantic evening rose sky with Canvas fireworks (including heart-shaped bursts),
 * soft glowing trails, automatic completion after the main celebration,
 * "Celebrate Again" button, and accessible reduced-motion static celebration.
 */
export const FireworksCelebration: React.FC<FireworksCelebrationProps> = ({
  surpriseTriggerCount,
}) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reducedMotion = useReducedMotion();

  const [celebrationCycle, setCelebrationCycle] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  // Trigger fresh celebration when secret gift is opened
  useEffect(() => {
    if (surpriseTriggerCount > 0) {
      setCelebrationCycle((c) => c + 1);
    }
  }, [surpriseTriggerCount]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => setIsVisible(entry.isIntersecting),
      { threshold: 0.05 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const handleCelebrateAgain = useCallback(() => {
    setCelebrationCycle((c) => c + 1);
  }, []);

  useEffect(() => {
    if (reducedMotion || !isVisible) return;

    const canvas = canvasRef.current;
    const section = sectionRef.current;
    if (!canvas || !section) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let rafId: number | null = null;
    let width = section.clientWidth || window.innerWidth;
    let height = section.clientHeight || window.innerHeight;
    let dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = section.clientWidth || window.innerWidth;
      height = section.clientHeight || window.innerHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const particles: FireworkParticle[] = [];

    const spawnBurst = (cx: number, cy: number, heartShape: boolean) => {
      const color = FIREWORK_COLORS[Math.floor(Math.random() * FIREWORK_COLORS.length)];
      if (heartShape) {
        const points = 56;
        const scale = width < 640 ? 0.23 : 0.34;
        for (let i = 0; i < points; i++) {
          const t = (Math.PI * 2 * i) / points;
          const hx = 16 * Math.pow(Math.sin(t), 3);
          const hy = -(
            13 * Math.cos(t) -
            5 * Math.cos(2 * t) -
            2 * Math.cos(3 * t) -
            Math.cos(4 * t)
          );
          particles.push({
            x: cx,
            y: cy,
            prevX: cx,
            prevY: cy,
            vx: hx * scale,
            vy: hy * scale,
            alpha: 1,
            decay: 0.0075 + Math.random() * 0.0035,
            size: 2.6 + Math.random() * 1.4,
            color: i % 2 === 0 ? '#FADCE5' : '#E5C9AA',
          });
        }
      } else {
        const count = width < 640 ? 44 : 68;
        for (let i = 0; i < count; i++) {
          const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.14;
          const speed = 2.0 + Math.random() * 4.4;
          particles.push({
            x: cx,
            y: cy,
            prevX: cx,
            prevY: cy,
            vx: Math.cos(angle) * speed,
            vy: Math.sin(angle) * speed,
            alpha: 1,
            decay: 0.0085 + Math.random() * 0.006,
            size: 2.1 + Math.random() * 1.8,
            color,
          });
        }
      }
    };

    const startTime = performance.now();
    const intensiveDurationMs = 15000;
    let lastLaunch = 0;

    // Immediate opening trio framing the sky
    spawnBurst(width * 0.5, height * 0.22, true);
    spawnBurst(width * 0.22, height * 0.28, false);
    spawnBurst(width * 0.78, height * 0.26, false);

    const animate = (now: number) => {
      if (document.hidden) {
        rafId = requestAnimationFrame(animate);
        return;
      }

      ctx.clearRect(0, 0, width, height);

      const elapsed = now - startTime;
      if (elapsed < intensiveDurationMs && now - lastLaunch > 700) {
        lastLaunch = now;
        const isHeart = Math.random() < 0.45;
        spawnBurst(
          width * (0.14 + Math.random() * 0.72),
          height * (0.12 + Math.random() * 0.34),
          isHeart
        );
      }

      ctx.save();
      ctx.globalCompositeOperation = 'lighter';

      for (let i = particles.length - 1; i >= 0; i--) {
        const p = particles[i];
        p.prevX = p.x;
        p.prevY = p.y;
        p.vx *= 0.985;
        p.vy = p.vy * 0.985 + 0.028;
        p.x += p.vx;
        p.y += p.vy;
        p.alpha -= p.decay;

        if (p.alpha <= 0.02) {
          particles.splice(i, 1);
          continue;
        }

        ctx.globalAlpha = Math.max(0, p.alpha * 0.55);
        ctx.strokeStyle = p.color;
        ctx.lineWidth = p.size * 0.85;
        ctx.beginPath();
        ctx.moveTo(p.prevX, p.prevY);
        ctx.lineTo(p.x, p.y);
        ctx.stroke();

        ctx.globalAlpha = Math.max(0, p.alpha);
        ctx.fillStyle = p.color;
        ctx.shadowBlur = 14;
        ctx.shadowColor = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();

      if (elapsed < intensiveDurationMs || particles.length > 0) {
        rafId = requestAnimationFrame(animate);
      } else {
        ctx.clearRect(0, 0, width, height);
        rafId = null;
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId !== null) cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
    };
  }, [celebrationCycle, isVisible, reducedMotion]);

  return (
    <section
      id="celebration"
      ref={sectionRef}
      className="relative min-h-[100dvh] py-24 sm:py-32 px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-[#432633] via-[#341a26] to-[#26111b] text-[#FFF5F7] flex items-center"
    >
      {/* Delicate starry sky */}
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none">
        {[
          { top: '12%', left: '14%', delay: '0s' },
          { top: '18%', left: '78%', delay: '0.8s' },
          { top: '28%', left: '34%', delay: '1.4s' },
          { top: '22%', left: '62%', delay: '0.4s' },
          { top: '42%', left: '88%', delay: '1.1s' },
          { top: '54%', left: '10%', delay: '1.7s' },
          { top: '68%', left: '84%', delay: '0.6s' },
          { top: '76%', left: '22%', delay: '1.2s' },
        ].map((star, idx) => (
          <span
            key={idx}
            className="absolute w-1.5 h-1.5 rounded-full bg-[#E5C9AA]"
            style={{
              top: star.top,
              left: star.left,
              animation: reducedMotion ? 'none' : `twinkle 3.4s ease-in-out ${star.delay} infinite`,
            }}
          />
        ))}
      </div>

      {/* Reduced-motion static celebratory sparkles */}
      {reducedMotion && (
        <div aria-hidden="true" className="absolute inset-0 pointer-events-none opacity-45">
          <div className="absolute top-12 left-1/4 w-48 h-48 rounded-full bg-[#FADCE5]/20 blur-3xl" />
          <div className="absolute top-16 right-1/4 w-56 h-56 rounded-full bg-[#E5C9AA]/20 blur-3xl" />
        </div>
      )}

      {/* Fireworks Canvas */}
      {!reducedMotion && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="absolute inset-0 w-full h-full pointer-events-none z-10"
        />
      )}

      <div className="relative z-20 max-w-4xl mx-auto w-full text-center">
        <span className="inline-block text-xs uppercase tracking-[0.3em] text-[#E5C9AA] mb-4">
          {ANNIVERSARY_CONFIG.compactDateRange}
        </span>

        <h2 className="font-serif-display text-4xl sm:text-6xl md:text-7xl font-semibold tracking-wide text-white leading-tight">
          {ANNIVERSARY_CONFIG.finale.mainTitle}
        </h2>

        <p className="mt-4 font-serif-display text-3xl sm:text-5xl text-[#FADCE5]">
          My{' '}
          <span lang="my" className="font-myanmar font-semibold text-[#E5C9AA]">
            {ANNIVERSARY_CONFIG.nickname}
          </span>
        </p>

        {/* Illuminated Portrait Frame */}
        <div className="my-10 sm:my-12 max-w-md mx-auto">
          <div className="relative rounded-[30px] p-2.5 bg-gradient-to-br from-[#E5C9AA]/70 via-[#B76E79]/50 to-[#FADCE5]/60 shadow-[0_25px_70px_-15px_rgba(250,220,229,0.28)]">
            <div className="rounded-[24px] overflow-hidden aspect-[4/3] bg-[#2a151e]">
              <SafeImage
                src={ANNIVERSARY_CONFIG.photos.finale.src}
                alt={ANNIVERSARY_CONFIG.photos.finale.alt}
                objectPosition={ANNIVERSARY_CONFIG.photos.finale.objectPosition}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Poetic Celebration Lines */}
        <div className="space-y-2.5 font-serif-display italic text-xl sm:text-2xl text-[#FADCE5] max-w-xl mx-auto mb-9">
          {ANNIVERSARY_CONFIG.finale.lines.map((line) => (
            <p key={line}>{line}</p>
          ))}
        </div>

        <button
          type="button"
          onClick={handleCelebrateAgain}
          className="inline-flex items-center gap-2 rounded-full px-8 py-3.5 bg-[#FFF5F7] hover:bg-[#FADCE5] text-[#432633] font-medium text-sm sm:text-base tracking-wide shadow-xl transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
        >
          <Sparkles className="w-4 h-4 text-[#B76E79]" />
          {ANNIVERSARY_CONFIG.finale.celebrateAgainLabel}
        </button>
      </div>
    </section>
  );
};

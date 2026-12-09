import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ChevronDown } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { SafeImage } from '../components/SafeImage';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 3 — Cinematic Anniversary Hero
 * - Desktop / Tablet (>= sm): full-bleed personal photograph hero with slow zoom,
 *   light leak, and editorial typography overlay.
 * - Mobile (< sm): atmospheric blurred backdrop + uncropped luminous framed 3:2
 *   couple photograph above the typography so both faces are 100% visible.
 */
export const CinematicHero: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.hero-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.95,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform',
      });

      if (bgRef.current) {
        gsap.to(bgRef.current, {
          yPercent: 10,
          ease: 'none',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const scrollToCounter = () => {
    const el = document.getElementById('counter');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative min-h-[100dvh] w-full flex items-center justify-center overflow-hidden bg-[#432633]"
    >
      {/* Desktop/Tablet Full-Bleed Background */}
      <div
        ref={bgRef}
        className="hidden sm:block absolute inset-0 scale-105 will-change-transform"
      >
        <SafeImage
          src={ANNIVERSARY_CONFIG.photos.hero.src}
          fallbackSrc={ANNIVERSARY_CONFIG.photos.hero.fallbackSrc}
          alt={ANNIVERSARY_CONFIG.photos.hero.alt}
          objectPosition={ANNIVERSARY_CONFIG.photos.hero.objectPosition}
          loading="eager"
          decoding="sync"
          className="w-full h-full object-cover animate-ken-burns"
        />
      </div>

      {/* Mobile Soft Atmospheric Blurred Backdrop */}
      <div className="sm:hidden absolute inset-0 overflow-hidden" aria-hidden="true">
        <img
          src={ANNIVERSARY_CONFIG.photos.hero.src}
          alt=""
          className="w-full h-full object-cover scale-125 blur-2xl opacity-45"
        />
      </div>

      {/* Soft Pink & Evening Rose Cinematic Overlays */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-[#2a151e]/92 via-[#432633]/52 to-[#432633]/35"
      />
      <div
        aria-hidden="true"
        className="hidden sm:block absolute inset-0 bg-gradient-to-r from-[#432633]/50 via-transparent to-[#B76E79]/25"
      />
      {/* Warm romantic light leak */}
      <div
        aria-hidden="true"
        className="absolute -top-24 -right-24 w-[420px] h-[420px] rounded-full bg-[#FADCE5]/25 blur-3xl pointer-events-none"
      />
      <div className="absolute inset-0 film-grain" aria-hidden="true" />

      {/* Content */}
      <div className="relative z-20 w-full max-w-4xl mx-auto px-5 sm:px-8 pt-20 pb-24 sm:py-24 text-center text-[#FFF5F7]">
        {/* Mobile Uncropped Framed Portrait so both faces are 100% visible */}
        <div className="sm:hidden hero-reveal mb-6 mx-auto max-w-[340px]">
          <div className="relative rounded-[26px] p-1.5 bg-gradient-to-br from-[#FADCE5]/70 via-[#E5C9AA]/55 to-[#B76E79]/60 shadow-[0_22px_50px_-14px_rgba(20,8,14,0.65)]">
            <div className="aspect-[3/2] rounded-[20px] overflow-hidden bg-[#2b151e]">
              <SafeImage
                src={ANNIVERSARY_CONFIG.photos.hero.src}
                fallbackSrc={ANNIVERSARY_CONFIG.photos.hero.fallbackSrc}
                alt={ANNIVERSARY_CONFIG.photos.hero.alt}
                objectPosition="50% 25%"
                loading="eager"
                decoding="sync"
                className="w-full h-full object-cover animate-ken-burns"
              />
            </div>
          </div>
        </div>

        <div className="hero-reveal inline-flex items-center gap-2 rounded-full px-4 py-1.5 bg-[#FFF5F7]/15 backdrop-blur-md border border-[#E5C9AA]/40 mb-4 sm:mb-5">
          <span className="text-[10px] sm:text-xs uppercase tracking-[0.22em] sm:tracking-[0.26em] text-[#FFF5F7]">
            {ANNIVERSARY_CONFIG.dateRangeBanner}
          </span>
        </div>

        <h1 className="hero-reveal font-serif-display text-5xl sm:text-7xl md:text-8xl font-semibold tracking-tight text-white leading-[1.03] drop-shadow-sm">
          {ANNIVERSARY_CONFIG.hero.mainHeadline}
        </h1>

        <p className="hero-reveal font-script text-3xl sm:text-5xl text-[#FADCE5] mt-1.5 sm:mt-2 mb-4 sm:mb-5">
          {ANNIVERSARY_CONFIG.hero.secondaryHeadline}
        </p>

        <p className="hero-reveal font-serif-display text-lg sm:text-2xl text-[#FFF5F7] mb-2.5 sm:mb-3">
          Happy 2nd Anniversary,{' '}
          <span lang="my" className="font-myanmar font-medium text-[#FADCE5]">
            {ANNIVERSARY_CONFIG.nickname}
          </span>
          .
        </p>

        <p className="hero-reveal text-sm sm:text-base text-[#FFF5F7]/90 max-w-xl mx-auto leading-relaxed mb-7 sm:mb-8">
          {ANNIVERSARY_CONFIG.hero.supportingMessage}
        </p>

        <div className="hero-reveal flex flex-col items-center gap-5 sm:gap-6">
          <button
            type="button"
            onClick={scrollToCounter}
            className="inline-flex items-center justify-center rounded-full px-8 py-3.5 bg-[#FFF5F7] text-[#432633] hover:bg-[#FADCE5] font-medium text-sm sm:text-base tracking-wide shadow-xl transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
          >
            {ANNIVERSARY_CONFIG.hero.ctaLabel}
          </button>

          <button
            type="button"
            onClick={scrollToCounter}
            aria-label="Scroll down to relationship counter"
            className="text-[#FADCE5]/85 hover:text-white flex flex-col items-center gap-1 text-xs tracking-[0.2em] uppercase transition-colors cursor-pointer"
          >
            <span>Scroll</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </button>
        </div>
      </div>
    </section>
  );
};

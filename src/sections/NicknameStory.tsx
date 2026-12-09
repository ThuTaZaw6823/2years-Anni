import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { FloralDivider } from '../components/FloralAccent';
import { SafeImage } from '../components/SafeImage';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { triggerPetalBurst } from '../utils/time';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 5 — The Beginning of Our Story
 * Celebrates December 10, 2024 and the emotional reveal of the nickname “ပေါက်စလေး”.
 */
export const NicknameStory: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const nicknameStageRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.story-fade', {
        y: 24,
        opacity: 0,
        duration: 0.9,
        stagger: 0.14,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
          once: true,
        },
      });

      if (nicknameStageRef.current) {
        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: nicknameStageRef.current,
            start: 'top 78%',
            once: true,
            onEnter: () => triggerPetalBurst(14),
          },
        });

        tl.from('.nickname-lead', {
          y: 16,
          opacity: 0,
          duration: 0.75,
          ease: 'power2.out',
        })
          .to({}, { duration: 0.45 }) // Brief deliberate pause before revealing nickname
          .from('.nickname-centerpiece', {
            scale: 0.88,
            opacity: 0,
            duration: 1.05,
            ease: 'power3.out',
          })
          .from(
            '.nickname-followup',
            {
              y: 18,
              opacity: 0,
              duration: 0.85,
              stagger: 0.16,
              ease: 'power2.out',
            },
            '-=0.25'
          );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const earlyPhoto = ANNIVERSARY_CONFIG.nicknameStory.earlyStoryPhoto;

  return (
    <section
      id="beginning"
      ref={sectionRef}
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-[#FFF5F7] via-[#FADCE5]/45 to-[#FFF5F7]"
    >
      <div
        aria-hidden="true"
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[520px] rounded-full bg-[#FADCE5]/65 blur-3xl pointer-events-none"
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <span className="story-fade inline-block text-xs uppercase tracking-[0.28em] text-[#B76E79] font-medium mb-3">
          Chapter Five
        </span>

        <h2 className="story-fade font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#432633]">
          {ANNIVERSARY_CONFIG.nicknameStory.heading}
        </h2>

        <p className="story-fade font-serif-display text-3xl sm:text-4xl text-[#B76E79] italic mt-4 mb-5">
          {ANNIVERSARY_CONFIG.nicknameStory.date}
        </p>

        <p className="story-fade text-base sm:text-lg text-[#633B48] leading-relaxed max-w-xl mx-auto">
          {ANNIVERSARY_CONFIG.nicknameStory.openingParagraph}
        </p>

        <FloralDivider className="story-fade my-12" />

        {/* Nickname Reveal Sequence */}
        <div ref={nicknameStageRef} className="py-6 sm:py-10">
          <p className="nickname-lead font-serif-display italic text-2xl sm:text-3xl text-[#633B48] mb-8">
            {ANNIVERSARY_CONFIG.nicknameStory.leadIn}
          </p>

          <div className="nickname-centerpiece relative inline-flex flex-col items-center justify-center px-8 sm:px-14 py-8 sm:py-10 rounded-[36px] bg-white/80 border border-[#B76E79]/30 shadow-[0_24px_60px_-15px_rgba(183,110,121,0.38)]">
            <div
              aria-hidden="true"
              className="absolute inset-0 rounded-[36px] bg-gradient-to-br from-[#FADCE5]/45 via-transparent to-[#E5C9AA]/30 pointer-events-none"
            />
            <span
              lang="my"
              className="relative font-myanmar text-5xl sm:text-6xl md:text-7xl font-semibold text-[#432633] leading-[1.6]"
            >
              {ANNIVERSARY_CONFIG.nickname}
            </span>
          </div>

          <p className="nickname-followup mt-9 font-serif-display italic text-xl sm:text-2xl text-[#633B48]">
            {ANNIVERSARY_CONFIG.nicknameStory.followUp}
          </p>

          {/* Burmese Keepsake Quote */}
          <div className="nickname-followup mt-8 glass-ivory rounded-3xl p-6 sm:p-8 border border-[#B76E79]/25 max-w-2xl mx-auto">
            <p
              lang="my"
              className="font-myanmar text-base sm:text-lg text-[#432633] leading-[2.05]"
            >
              “{ANNIVERSARY_CONFIG.nicknameStory.burmeseMessage}”
            </p>
          </div>
        </div>

        {/* Optional Early Photo Slot (only rendered if user sets earlyStoryPhoto in config) */}
        {earlyPhoto && (
          <div className="mt-10 max-w-md mx-auto rounded-3xl overflow-hidden border border-[#B76E79]/25 shadow-xl bg-white p-3">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden">
              <SafeImage
                src={earlyPhoto.src}
                alt={earlyPhoto.alt}
                objectPosition={earlyPhoto.objectPosition}
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
};

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Sparkles } from 'lucide-react';
import { TIMELINE_CHAPTERS } from '../config/timeline';
import { SafeImage } from '../components/SafeImage';
import { FloralDivider } from '../components/FloralAccent';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

/**
 * Relationship Timeline
 * Five milestone chapters: vertical animated timeline on mobile,
 * alternating editorial cards on desktop.
 */
export const LoveTimeline: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const progressLineRef = useRef<HTMLDivElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      if (progressLineRef.current) {
        gsap.fromTo(
          progressLineRef.current,
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: '.timeline-track',
              start: 'top 75%',
              end: 'bottom 70%',
              scrub: true,
            },
          }
        );
      }

      gsap.utils.toArray<HTMLElement>('.timeline-card').forEach((card) => {
        gsap.from(card, {
          y: 30,
          opacity: 0,
          duration: 0.85,
          ease: 'power2.out',
          clearProps: 'transform',
          scrollTrigger: {
            trigger: card,
            start: 'top 84%',
            once: true,
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <section id="timeline" ref={sectionRef} className="relative py-20 sm:py-28 px-4 sm:px-6 silk-ivory">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <span className="inline-block text-xs uppercase tracking-[0.28em] text-[#B76E79] font-medium mb-3">
            Our Journey
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#432633]">
            Five Chapters of Us
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#633B48]/85 leading-relaxed">
            Every chapter brought us closer, from our very first day to two unforgettable years.
          </p>
          <FloralDivider className="mt-6" />
        </div>

        {/* Timeline Track */}
        <div className="timeline-track relative">
          {/* Spine line (left on mobile, center on desktop) */}
          <div
            aria-hidden="true"
            className="absolute top-0 bottom-0 left-5 lg:left-1/2 lg:-translate-x-1/2 w-[2px] bg-[#E8A9BE]/35"
          >
            <div
              ref={progressLineRef}
              className="w-full h-full bg-gradient-to-b from-[#B76E79] via-[#E8A9BE] to-[#E5C9AA] origin-top"
            />
          </div>

          <div className="space-y-12 sm:space-y-16">
            {TIMELINE_CHAPTERS.map((chapter, index) => {
              const isEven = index % 2 === 0;

              return (
                <div
                  key={chapter.id}
                  className="timeline-card relative pl-14 lg:pl-0 lg:grid lg:grid-cols-2 lg:gap-12 items-center"
                >
                  {/* Node medallion on spine */}
                  <div
                    aria-hidden="true"
                    className="absolute left-5 lg:left-1/2 top-7 -translate-x-1/2 w-5 h-5 rounded-full bg-[#FFF5F7] border-[3px] border-[#B76E79] shadow-md z-10"
                  />

                  {/* Spacer / opposite side date marker on desktop */}
                  <div
                    className={`hidden lg:flex flex-col ${
                      isEven ? 'lg:order-2 lg:items-start' : 'lg:order-1 lg:items-end'
                    }`}
                  >
                    <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/75 border border-[#B76E79]/25 text-xs uppercase tracking-[0.22em] text-[#B76E79]">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>{chapter.badgeText}</span>
                    </div>
                    {chapter.date && (
                      <p className="mt-3 font-serif-display italic text-3xl text-[#633B48]/85">
                        {chapter.date}
                      </p>
                    )}
                  </div>

                  {/* Content Card */}
                  <div className={isEven ? 'lg:order-1' : 'lg:order-2'}>
                    <article className="glass-ivory rounded-[28px] p-6 sm:p-8 shadow-lg">
                      <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                        <span className="text-xs uppercase tracking-[0.24em] text-[#B76E79] font-semibold">
                          {chapter.chapterNumber}
                        </span>
                        <span className="lg:hidden text-[11px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full bg-[#FADCE5]/70 text-[#633B48]">
                          {chapter.badgeText}
                        </span>
                      </div>

                      {chapter.date && (
                        <p className="lg:hidden font-serif-display italic text-lg text-[#B76E79] mb-1">
                          {chapter.date}
                        </p>
                      )}

                      <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#432633] leading-snug">
                        {chapter.title}
                      </h3>

                      <p className="mt-3 text-sm sm:text-base text-[#633B48]/90 leading-relaxed">
                        {chapter.description}
                      </p>

                      {/* Optional photo collage */}
                      {chapter.image && (
                        <div
                          className={`mt-5 grid gap-3 ${
                            chapter.secondaryImage ? 'grid-cols-2' : 'grid-cols-1'
                          }`}
                        >
                          <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#B76E79]/20 shadow-sm">
                            <SafeImage
                              src={chapter.image}
                              alt={chapter.imageAlt ?? chapter.title}
                              objectPosition={chapter.imagePosition ?? '50% 25%'}
                              className="w-full h-full object-cover"
                            />
                          </div>
                          {chapter.secondaryImage && (
                            <div className="aspect-[4/5] rounded-2xl overflow-hidden border border-[#B76E79]/20 shadow-sm">
                              <SafeImage
                                src={chapter.secondaryImage}
                                alt={chapter.secondaryImageAlt ?? chapter.title}
                                objectPosition={chapter.secondaryImagePosition ?? '50% 25%'}
                                className="w-full h-full object-cover"
                              />
                            </div>
                          )}
                        </div>
                      )}

                      {/* Optional video slot */}
                      {chapter.video && (
                        <div className="mt-5 rounded-2xl overflow-hidden border border-[#B76E79]/20">
                          <video
                            src={chapter.video}
                            controls
                            playsInline
                            preload="metadata"
                            className="w-full h-auto"
                          />
                        </div>
                      )}
                    </article>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

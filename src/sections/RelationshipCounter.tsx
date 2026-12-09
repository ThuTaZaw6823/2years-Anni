import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { useRelationshipTimer } from '../hooks/useRelationshipTimer';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { padTwo } from '../utils/time';
import { FloralDivider } from '../components/FloralAccent';

gsap.registerPlugin(ScrollTrigger);

/**
 * Chapter 4 — Every Second With You
 * Keeps fixed 2nd-anniversary milestone statistics separate from the
 * live elapsed counter calculated from December 10, 2024 00:00 Asia/Bangkok.
 */
export const RelationshipCounter: React.FC = () => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const elapsed = useRelationshipTimer(ANNIVERSARY_CONFIG.startDateIso);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    if (reducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      gsap.from('.counter-reveal', {
        y: 26,
        opacity: 0,
        duration: 0.8,
        stagger: 0.08,
        ease: 'power2.out',
        clearProps: 'transform',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      });

      const numberNodes = gsap.utils.toArray<HTMLElement>('.milestone-number');
      numberNodes.forEach((node) => {
        const target = Number(node.dataset.value || '0');
        const counterObj = { val: Math.floor(target * 0.85) };
        gsap.to(counterObj, {
          val: target,
          duration: 0.75,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: node,
            start: 'top 95%',
            once: true,
          },
          onUpdate: () => {
            node.textContent = Math.round(counterObj.val).toLocaleString('en-US');
          },
          onComplete: () => {
            node.textContent = target.toLocaleString('en-US');
          },
        });
      });
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const liveUnits = [
    { label: 'Days', value: elapsed.days.toLocaleString('en-US') },
    { label: 'Hours', value: padTwo(elapsed.hours) },
    { label: 'Minutes', value: padTwo(elapsed.minutes) },
    { label: 'Seconds', value: padTwo(elapsed.seconds) },
  ];

  return (
    <section id="counter" ref={sectionRef} className="relative py-20 sm:py-28 px-4 sm:px-6 silk-ivory">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="counter-reveal inline-block text-xs uppercase tracking-[0.28em] text-[#B76E79] font-medium mb-3">
            Chapter Four
          </span>
          <h2 className="counter-reveal font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#432633] leading-tight">
            {ANNIVERSARY_CONFIG.counter.heading}
          </h2>
          <p className="counter-reveal mt-4 text-sm sm:text-base text-[#633B48]/90 leading-relaxed">
            {ANNIVERSARY_CONFIG.counter.supportingMessage}
          </p>
          <FloralDivider className="counter-reveal mt-6" />
        </div>

        {/* Fixed Second Anniversary Milestones */}
        <div className="mb-12">
          <p className="counter-reveal text-center text-xs uppercase tracking-[0.24em] text-[#B76E79] font-medium mb-5">
            {ANNIVERSARY_CONFIG.counter.milestonesHeading} — {ANNIVERSARY_CONFIG.anniversaryDateDisplay}
          </p>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3.5 sm:gap-5">
            {ANNIVERSARY_CONFIG.counter.fixedMilestones.map((item) => (
              <div
                key={item.id}
                className="counter-reveal glass-ivory rounded-3xl p-5 sm:p-7 text-center transition-transform duration-300 hover:-translate-y-1"
              >
                <div
                  data-value={item.value}
                  className="milestone-number font-serif-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#432633] tabular-nums"
                >
                  {item.value.toLocaleString('en-US')}
                </div>
                <div className="mt-1.5 text-xs sm:text-sm uppercase tracking-[0.2em] text-[#B76E79] font-medium">
                  {item.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Separate Live Elapsed Counter */}
        <div className="counter-reveal glass-ivory rounded-[32px] p-6 sm:p-10 border border-[#B76E79]/30 text-center">
          <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
            <span className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.24em] text-[#B76E79] font-medium">
              <span className="w-2 h-2 rounded-full bg-[#B76E79] animate-pulse" aria-hidden="true" />
              {ANNIVERSARY_CONFIG.counter.liveHeading}
            </span>
            <span className="text-xs text-[#633B48]/65">
              (Since {ANNIVERSARY_CONFIG.startDateDisplay} · {ANNIVERSARY_CONFIG.timezoneLabel})
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-5">
            {liveUnits.map((unit) => (
              <div
                key={unit.label}
                className="rounded-2xl bg-[#FFF5F7]/85 border border-[#E8A9BE]/40 py-4 px-3"
              >
                <div className="font-serif-display text-3xl sm:text-4xl md:text-5xl font-semibold text-[#432633] tabular-nums">
                  {unit.value}
                </div>
                <div className="mt-1 text-[11px] sm:text-xs uppercase tracking-[0.22em] text-[#B76E79]">
                  {unit.label}
                </div>
              </div>
            ))}
          </div>
        </div>

        <p className="counter-reveal text-center font-serif-display italic text-xl sm:text-2xl text-[#432633] mt-10 max-w-2xl mx-auto leading-relaxed">
          If I could live these moments again, I would still choose every single one with you,{' '}
          <span lang="my" className="font-myanmar not-italic font-medium text-[#B76E79]">
            {ANNIVERSARY_CONFIG.nickname}
          </span>
          .
        </p>
      </div>
    </section>
  );
};

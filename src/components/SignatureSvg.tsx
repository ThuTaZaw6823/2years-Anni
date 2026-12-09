import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useReducedMotion } from '../hooks/useReducedMotion';

gsap.registerPlugin(ScrollTrigger);

interface SignatureSvgProps {
  text?: string;
  className?: string;
  animateOnScroll?: boolean;
}

/**
 * Handwritten signature reveal combining a delicate SVG cursive flourish line
 * with the Allura English signature.
 */
export const SignatureSvg: React.FC<SignatureSvgProps> = ({
  text = 'Forever yours.',
  className = '',
  animateOnScroll = true,
}) => {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const pathRef = useRef<SVGPathElement | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const path = pathRef.current;
    const container = containerRef.current;
    if (!path || !container) return;

    const length = path.getTotalLength();

    if (reducedMotion) {
      path.style.strokeDasharray = `${length}`;
      path.style.strokeDashoffset = '0';
      return;
    }

    const ctx = gsap.context(() => {
      gsap.set(path, {
        strokeDasharray: length,
        strokeDashoffset: length,
      });

      gsap.to(path, {
        strokeDashoffset: 0,
        duration: 1.8,
        ease: 'power2.out',
        scrollTrigger: animateOnScroll
          ? {
              trigger: container,
              start: 'top 88%',
              once: true,
            }
          : undefined,
      });
    }, containerRef);

    return () => ctx.revert();
  }, [animateOnScroll, reducedMotion]);

  return (
    <div ref={containerRef} className={`inline-flex flex-col items-center ${className}`}>
      <span className="font-script text-4xl sm:text-5xl text-[#633B48] leading-tight select-none">
        {text}
      </span>
      <svg
        viewBox="0 0 220 26"
        className="w-44 sm:w-52 h-6 -mt-1 text-[#B76E79]"
        fill="none"
        aria-hidden="true"
      >
        <path
          ref={pathRef}
          d="M8 15C44 6 88 22 132 12C162 5 186 14 210 9"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
        />
      </svg>
    </div>
  );
};

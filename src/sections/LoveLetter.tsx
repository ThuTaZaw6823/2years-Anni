import React, { useEffect, useRef, useState } from 'react';
import { MailOpen, Sparkles } from 'lucide-react';
import { LOVE_LETTER_CONFIG } from '../config/loveLetter';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { FloralCornerSprig, FloralDivider } from '../components/FloralAccent';
import { SafeImage } from '../components/SafeImage';
import { SignatureSvg } from '../components/SignatureSvg';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { triggerPetalBurst } from '../utils/time';

interface LoveLetterProps {
  onReadingStateChange: (isReadingInView: boolean) => void;
}

/**
 * Chapter 8 — A Letter From My Heart
 * Sealed letter cover -> unfolds luxury paper sheet -> progressive paragraph reveal
 * -> gentle music ducking while actively reading -> instant "Reveal Full Letter" option.
 */
export const LoveLetter: React.FC<LoveLetterProps> = ({ onReadingStateChange }) => {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [isOpened, setIsOpened] = useState(false);
  const [visibleCount, setVisibleCount] = useState(0);
  const [isInView, setIsInView] = useState(false);
  const reducedMotion = useReducedMotion();

  const totalParagraphs = LOVE_LETTER_CONFIG.paragraphs.length;

  // Observe whether the letter section is on screen to duck/restore music volume
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    onReadingStateChange(isOpened && isInView);
  }, [isOpened, isInView, onReadingStateChange]);

  // Progressive paragraph reveal once opened
  useEffect(() => {
    if (!isOpened) return;

    if (reducedMotion) {
      setVisibleCount(totalParagraphs);
      return;
    }

    if (visibleCount >= totalParagraphs) return;

    const timer = window.setTimeout(() => {
      setVisibleCount((prev) => Math.min(totalParagraphs, prev + 1));
    }, 680);

    return () => window.clearTimeout(timer);
  }, [isOpened, visibleCount, totalParagraphs, reducedMotion]);

  const handleOpenLetter = () => {
    setIsOpened(true);
    setVisibleCount(reducedMotion ? totalParagraphs : 2);
    triggerPetalBurst(12);
  };

  const renderParagraphWithBurmese = (text: string) => {
    const token = ANNIVERSARY_CONFIG.nickname;
    if (!text.includes(token)) return text;

    const parts = text.split(token);
    return (
      <>
        {parts.map((part, idx) => (
          <React.Fragment key={idx}>
            {part}
            {idx < parts.length - 1 && (
              <span lang="my" className="font-myanmar text-[#B76E79] font-medium">
                {token}
              </span>
            )}
          </React.Fragment>
        ))}
      </>
    );
  };

  return (
    <section
      id="letter"
      ref={sectionRef}
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#FFF5F7] via-[#FADCE5]/40 to-[#FFF5F7]"
    >
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-12 sm:mb-14">
          <span className="inline-block text-xs uppercase tracking-[0.28em] text-[#B76E79] font-medium mb-3">
            Chapter Eight
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#432633]">
            {LOVE_LETTER_CONFIG.sectionHeading}
          </h2>
          <FloralDivider className="mt-6" />
        </div>

        {!isOpened ? (
          /* Sealed Handwritten Letter Cover */
          <div className="relative rounded-[32px] paper-texture border border-[#B76E79]/30 shadow-[0_28px_65px_-18px_rgba(99,59,72,0.24)] p-7 sm:p-12 text-center overflow-hidden">
            <FloralCornerSprig className="w-20 h-20 absolute top-1 left-1 opacity-70" />
            <FloralCornerSprig className="w-20 h-20 absolute bottom-1 right-1 rotate-180 opacity-70" />

            <div className="relative z-10 flex flex-col items-center">
              {/* Keepsake rose portrait tucked beside seal */}
              <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full p-1.5 bg-white border border-[#E5C9AA] shadow-lg mb-6 overflow-hidden">
                <SafeImage
                  src={ANNIVERSARY_CONFIG.photos.letterAccent.src}
                  alt={ANNIVERSARY_CONFIG.photos.letterAccent.alt}
                  objectPosition={ANNIVERSARY_CONFIG.photos.letterAccent.objectPosition}
                  className="w-full h-full object-cover rounded-full"
                />
              </div>

              <p className="font-serif-display italic text-2xl sm:text-3xl text-[#432633] mb-6 max-w-md leading-relaxed">
                “To my{' '}
                <span lang="my" className="font-myanmar not-italic font-medium text-[#B76E79]">
                  {ANNIVERSARY_CONFIG.nickname}
                </span>
                , with all my love.”
              </p>

              <button
                type="button"
                onClick={handleOpenLetter}
                className="inline-flex items-center gap-2.5 rounded-full px-8 py-3.5 bg-[#B76E79] hover:bg-[#a25a65] text-white font-medium text-sm sm:text-base tracking-wide shadow-[0_12px_28px_-8px_rgba(183,110,121,0.55)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
              >
                <MailOpen className="w-4 h-4" />
                {LOVE_LETTER_CONFIG.openButtonLabel}
              </button>
            </div>
          </div>
        ) : (
          /* Unfolded Luxury Paper Love Letter */
          <article className="relative rounded-[32px] paper-texture border border-[#B76E79]/30 shadow-[0_30px_70px_-20px_rgba(99,59,72,0.25)] p-7 sm:p-12 md:p-14 overflow-hidden">
            <FloralCornerSprig className="w-20 h-20 absolute top-1 left-1 opacity-60" />
            <FloralCornerSprig className="w-20 h-20 absolute bottom-1 right-1 rotate-180 opacity-60" />

            <div className="relative z-10">
              <div className="flex flex-wrap items-center justify-between gap-3 mb-8 pb-5 border-b border-[#B76E79]/20">
                <h3 className="font-serif-display text-2xl sm:text-3xl font-semibold text-[#432633]">
                  To My Dearest{' '}
                  <span lang="my" className="font-myanmar font-semibold text-[#B76E79]">
                    {ANNIVERSARY_CONFIG.nickname}
                  </span>
                  ,
                </h3>

                {visibleCount < totalParagraphs && (
                  <button
                    type="button"
                    onClick={() => setVisibleCount(totalParagraphs)}
                    className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B76E79] hover:text-[#432633] px-3.5 py-1.5 rounded-full border border-[#B76E79]/30 bg-white/75 transition-colors cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    {LOVE_LETTER_CONFIG.revealAllLabel}
                  </button>
                )}
              </div>

              <div
                lang="my"
                className="font-myanmar space-y-6 text-[#432633] text-base sm:text-[17px] leading-[2.05] font-normal whitespace-pre-line"
              >
                {LOVE_LETTER_CONFIG.paragraphs.map((paragraph, idx) => {
                  const isVisible = idx < visibleCount;
                  const isEdgeHighlight = idx === 0 || idx === totalParagraphs - 1;
                  return (
                    <p
                      key={idx}
                      className={`transition-all duration-700 ${
                        isEdgeHighlight
                          ? 'text-lg sm:text-xl font-semibold text-[#B76E79]'
                          : ''
                      } ${
                        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-3 pointer-events-none'
                      }`}
                    >
                      {renderParagraphWithBurmese(paragraph)}
                    </p>
                  );
                })}
              </div>

              {/* Signature footer */}
              <div
                className={`mt-12 pt-8 border-t border-[#B76E79]/20 flex flex-col items-end transition-opacity duration-700 ${
                  visibleCount >= totalParagraphs ? 'opacity-100' : 'opacity-0'
                }`}
              >
                <SignatureSvg
                  text={LOVE_LETTER_CONFIG.closing}
                  animateOnScroll={false}
                  className="items-end"
                />
              </div>
            </div>
          </article>
        )}
      </div>
    </section>
  );
};

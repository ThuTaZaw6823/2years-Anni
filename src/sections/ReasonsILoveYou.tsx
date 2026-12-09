import React, { useState } from 'react';
import { Heart, Sparkles } from 'lucide-react';
import { LOVE_REASONS } from '../config/reasons';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { FloralDivider } from '../components/FloralAccent';
import { triggerPetalBurst } from '../utils/time';

/**
 * Chapter 7 — Why You Are Special
 * Six interactive sealed envelope/flower cards that unfold to reveal romantic reasons.
 */
export const ReasonsILoveYou: React.FC = () => {
  const [openedIds, setOpenedIds] = useState<Record<string, boolean>>({});

  const openedCount = Object.values(openedIds).filter(Boolean).length;

  const toggleReason = (id: string) => {
    setOpenedIds((prev) => {
      const next = !prev[id];
      if (next) triggerPetalBurst(8);
      return { ...prev, [id]: next };
    });
  };

  const openAll = () => {
    const all: Record<string, boolean> = {};
    LOVE_REASONS.forEach((r) => {
      all[r.id] = true;
    });
    setOpenedIds(all);
    triggerPetalBurst(14);
  };

  return (
    <section id="reasons" className="relative py-20 sm:py-28 px-4 sm:px-6 silk-ivory">
      <div className="max-w-5xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
          <span className="inline-block text-xs uppercase tracking-[0.28em] text-[#B76E79] font-medium mb-3">
            Chapter Seven
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#432633]">
            Little Reasons Why I Love You.
          </h2>
          <p className="mt-4 text-sm sm:text-base text-[#633B48]/85">
            Tap each sealed note to open a little truth from my heart ({openedCount}/
            {LOVE_REASONS.length} opened).
          </p>

          {openedCount < LOVE_REASONS.length && (
            <button
              type="button"
              onClick={openAll}
              className="mt-4 inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.2em] text-[#B76E79] hover:text-[#633B48] underline underline-offset-4 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5" />
              Open All Notes
            </button>
          )}
          <FloralDivider className="mt-6" />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {LOVE_REASONS.map((reason) => {
            const isOpen = Boolean(openedIds[reason.id]);
            const hasBurmese = reason.message.includes(ANNIVERSARY_CONFIG.nickname);

            return (
              <button
                key={reason.id}
                type="button"
                onClick={() => toggleReason(reason.id)}
                aria-expanded={isOpen}
                className={`group relative rounded-[28px] p-6 sm:p-7 text-left transition-all duration-500 cursor-pointer min-h-[210px] flex flex-col justify-between overflow-hidden ${
                  isOpen
                    ? 'paper-texture border border-[#B76E79]/40 shadow-[0_22px_50px_-16px_rgba(183,110,121,0.34)] -translate-y-1'
                    : 'glass-ivory hover:bg-white/90 hover:-translate-y-1 shadow-md'
                }`}
              >
                {/* Decorative top envelope crease */}
                <div
                  aria-hidden="true"
                  className={`absolute top-0 left-0 right-0 h-16 transition-opacity duration-500 pointer-events-none ${
                    isOpen ? 'opacity-20' : 'opacity-65'
                  }`}
                >
                  <svg viewBox="0 0 320 64" preserveAspectRatio="none" className="w-full h-full">
                    <path
                      d="M0 0 L320 0 L160 58 Z"
                      fill="#FADCE5"
                      fillOpacity="0.65"
                      stroke="#B76E79"
                      strokeOpacity="0.25"
                    />
                  </svg>
                </div>

                <div className="relative z-10 flex items-center justify-between">
                  <span className="text-xs uppercase tracking-[0.24em] text-[#B76E79] font-semibold">
                    Note {reason.number}
                  </span>
                  <span
                    className={`w-9 h-9 rounded-full flex items-center justify-center transition-colors ${
                      isOpen
                        ? 'bg-[#B76E79] text-white'
                        : 'bg-[#FADCE5]/75 text-[#B76E79] group-hover:bg-[#B76E79] group-hover:text-white'
                    }`}
                  >
                    <Heart className={`w-4 h-4 ${isOpen ? 'fill-current' : ''}`} />
                  </span>
                </div>

                <div className="relative z-10 my-4">
                  {isOpen ? (
                    <p className="font-serif-display text-xl sm:text-2xl text-[#432633] leading-relaxed">
                      {hasBurmese ? (
                        <>
                          Because you are my one and only{' '}
                          <span
                            lang="my"
                            className="font-myanmar font-medium text-[#B76E79]"
                          >
                            {ANNIVERSARY_CONFIG.nickname}
                          </span>
                          .
                        </>
                      ) : (
                        reason.message
                      )}
                    </p>
                  ) : (
                    <div className="py-3">
                      <p className="font-serif-display italic text-2xl text-[#633B48]">
                        {reason.label}
                      </p>
                      <p className="mt-1.5 text-xs uppercase tracking-[0.2em] text-[#B76E79]">
                        Tap to open ♡
                      </p>
                    </div>
                  )}
                </div>

                <div className="relative z-10 flex items-center justify-between text-[11px] uppercase tracking-[0.2em] text-[#B76E79]/80">
                  <span>{isOpen ? 'From my heart' : 'Sealed'}</span>
                  <span>{isOpen ? 'Tap to fold' : 'Open'}</span>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </section>
  );
};

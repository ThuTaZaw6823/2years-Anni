import React, { useState } from 'react';
import { ArrowDown, Gift, Sparkles } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { SafeImage } from '../components/SafeImage';
import { FloralDivider } from '../components/FloralAccent';
import { triggerPetalBurst } from '../utils/time';

interface SecretGiftProps {
  onSurpriseOpened: () => void;
}

/**
 * Chapter 9 — One Last Surprise
 * 3D-inspired pastel pink gift box with champagne gold ribbon that unties,
 * opens, bursts rose petals & sparkles, and reveals a special photo + secret message.
 */
export const SecretGift: React.FC<SecretGiftProps> = ({ onSurpriseOpened }) => {
  const [stage, setStage] = useState<'wrapped' | 'untying' | 'opened'>('wrapped');

  const handleOpenGift = () => {
    if (stage !== 'wrapped') return;

    setStage('untying');
    triggerPetalBurst(22);

    window.setTimeout(() => {
      setStage('opened');
      onSurpriseOpened();
    }, 700);
  };

  const scrollToCelebration = () => {
    const el = document.getElementById('celebration');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const isOpened = stage === 'opened';

  return (
    <section
      id="surprise"
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden bg-gradient-to-b from-[#FFF5F7] via-[#FADCE5]/50 to-[#432633]"
    >
      <div className="relative z-10 max-w-3xl mx-auto text-center">
        <span className="inline-block text-xs uppercase tracking-[0.28em] text-[#B76E79] font-medium mb-3">
          Chapter Nine
        </span>

        <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#432633]">
          Wait,{' '}
          <span lang="my" className="font-myanmar font-semibold text-[#B76E79]">
            {ANNIVERSARY_CONFIG.nickname}
          </span>
          …
        </h2>
        <p className="mt-3 font-serif-display italic text-2xl sm:text-3xl text-[#633B48]">
          {ANNIVERSARY_CONFIG.secretSurprise.subLine}
        </p>

        <FloralDivider className="my-8" />

        {!isOpened ? (
          <div className="mt-8 flex flex-col items-center">
            {/* 3D-inspired Pastel Pink Gift Box with Champagne Gold Ribbon */}
            <div
              className={`relative w-52 h-52 sm:w-60 sm:h-60 mb-10 animate-gentle-float transition-transform duration-700 ${
                stage === 'untying' ? 'scale-105' : ''
              }`}
              aria-hidden="true"
            >
              {/* Soft aura glow */}
              <div className="absolute -inset-6 rounded-full bg-[#E5C9AA]/45 blur-2xl animate-breathing-glow" />

              {/* Box Lid */}
              <div
                className={`relative z-20 mx-auto w-[92%] h-14 rounded-2xl bg-gradient-to-b from-[#FADCE5] to-[#E8A9BE] border border-[#E5C9AA] shadow-lg transition-all duration-700 ${
                  stage === 'untying' ? '-translate-y-7 -rotate-6 opacity-85' : ''
                }`}
              >
                {/* Horizontal ribbon on lid */}
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-[#d4b08c] via-[#E5C9AA] to-[#d4b08c]" />
                {/* Ribbon Bow */}
                <div className="absolute -top-6 left-1/2 -translate-x-1/2 flex items-center justify-center">
                  <span className="w-8 h-6 rounded-full border-4 border-[#E5C9AA] bg-[#FFF5F7]/40 -rotate-12 -mr-1" />
                  <span className="w-4 h-4 rounded-full bg-[#E5C9AA] z-10 shadow-xs" />
                  <span className="w-8 h-6 rounded-full border-4 border-[#E5C9AA] bg-[#FFF5F7]/40 rotate-12 -ml-1" />
                </div>
              </div>

              {/* Box Base */}
              <div className="relative z-10 mx-auto -mt-2 w-[84%] h-36 sm:h-40 rounded-b-3xl bg-gradient-to-br from-[#FFF5F7] via-[#FADCE5] to-[#E8A9BE] border border-[#B76E79]/30 shadow-[0_25px_50px_-15px_rgba(67,38,51,0.45)] overflow-hidden">
                {/* Vertical gold ribbon */}
                <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-8 bg-gradient-to-r from-[#d4b08c] via-[#E5C9AA] to-[#d4b08c]" />
                {/* Horizontal gold ribbon */}
                <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-6 bg-gradient-to-b from-[#d4b08c] via-[#E5C9AA] to-[#d4b08c]" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <Sparkles className="w-6 h-6 text-white drop-shadow-xs" />
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={handleOpenGift}
              disabled={stage !== 'wrapped'}
              className="inline-flex items-center gap-2.5 rounded-full px-8 py-4 bg-gradient-to-r from-[#B76E79] to-[#8f4c57] hover:from-[#a55c67] hover:to-[#7a3d47] text-white font-medium text-sm sm:text-base tracking-wide shadow-[0_14px_34px_-8px_rgba(67,38,51,0.6)] transition-all duration-300 hover:-translate-y-0.5 cursor-pointer"
            >
              <Gift className="w-4 h-4" />
              {ANNIVERSARY_CONFIG.secretSurprise.buttonLabel}
            </button>
          </div>
        ) : (
          /* Revealed Secret Photo & Romantic Message */
          <div className="glass-ivory rounded-[32px] p-6 sm:p-10 shadow-2xl border border-[#E5C9AA]/70 max-w-2xl mx-auto">
            <div className="relative rounded-2xl overflow-hidden border border-[#E5C9AA]/60 shadow-lg mb-7 aspect-[16/11] bg-[#2b151e]">
              <SafeImage
                src={ANNIVERSARY_CONFIG.photos.surprise.src}
                fallbackSrc={ANNIVERSARY_CONFIG.photos.surprise.fallbackSrc}
                alt={ANNIVERSARY_CONFIG.photos.surprise.alt}
                objectPosition={ANNIVERSARY_CONFIG.photos.surprise.objectPosition}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="font-serif-display italic text-2xl sm:text-3xl text-[#432633] leading-relaxed mb-5">
              “{ANNIVERSARY_CONFIG.secretSurprise.secretMessage}”
            </p>

            <p className="font-serif-display text-xl sm:text-2xl text-[#B76E79] font-semibold mb-8">
              <span lang="my" className="font-myanmar">
                {ANNIVERSARY_CONFIG.nickname}
              </span>
              , I&apos;d choose you. Again and again.
            </p>

            <button
              type="button"
              onClick={scrollToCelebration}
              className="inline-flex items-center gap-2 rounded-full px-7 py-3 bg-[#432633] hover:bg-[#633B48] text-[#FFF5F7] text-sm font-medium tracking-wide shadow-md transition-colors cursor-pointer"
            >
              <span>Step Into Our Celebration</span>
              <ArrowDown className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
};

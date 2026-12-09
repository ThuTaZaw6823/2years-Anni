import React, { useState } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { FloralCornerSprig } from '../components/FloralAccent';
import { useReducedMotion } from '../hooks/useReducedMotion';
import { triggerPetalBurst } from '../utils/time';

interface AnniversaryEntranceProps {
  onStartMusic?: () => void;
  onOpenStory: (enableMusic: boolean) => void;
}

/**
 * Chapter 2 — To My ပေါက်စလေး
 * Interactive sealed pastel pink envelope with rose-gold wax seal,
 * delicate floral details, paper texture, and romantic unfolding sequence.
 */
export const AnniversaryEntrance: React.FC<AnniversaryEntranceProps> = ({
  onStartMusic,
  onOpenStory,
}) => {
  const [stage, setStage] = useState<'sealed' | 'unsealing' | 'revealed'>('sealed');
  const [playMusicOnOpen, setPlayMusicOnOpen] = useState(true);
  const reducedMotion = useReducedMotion();

  const handleOpen = () => {
    if (stage !== 'sealed') return;

    triggerPetalBurst(20);

    // Start music directly inside the user click gesture so browsers allow playback
    if (playMusicOnOpen) {
      onStartMusic?.();
    }

    if (reducedMotion) {
      setStage('revealed');
      window.setTimeout(() => onOpenStory(playMusicOnOpen), 350);
      return;
    }

    setStage('unsealing');
    window.setTimeout(() => {
      setStage('revealed');
    }, 650);

    window.setTimeout(() => {
      onOpenStory(playMusicOnOpen);
    }, 1850);
  };

  const isOpened = stage !== 'sealed';

  return (
    <section
      aria-label="Anniversary Invitation Envelope"
      className="relative min-h-[100dvh] w-full silk-ivory flex flex-col items-center justify-center px-4 py-10 overflow-hidden"
    >
      {/* Film grain & soft light leak */}
      <div className="absolute inset-0 film-grain" aria-hidden="true" />
      <div
        aria-hidden="true"
        className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-[#FADCE5]/75 blur-3xl animate-breathing-glow"
      />
      <div
        aria-hidden="true"
        className="absolute -bottom-24 -right-24 w-96 h-96 rounded-full bg-[#E5C9AA]/45 blur-3xl animate-breathing-glow"
      />

      <div className="relative z-20 w-full max-w-xl mx-auto flex flex-col items-center text-center">
        {/* Date Pill */}
        <div className="inline-flex items-center gap-2 rounded-full px-4 py-1.5 bg-white/75 border border-[#B76E79]/25 shadow-xs mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#B76E79]" aria-hidden="true" />
          <span className="text-xs uppercase tracking-[0.26em] text-[#633B48] font-medium">
            {ANNIVERSARY_CONFIG.entrance.date}
          </span>
        </div>

        {/* Interactive Pastel Pink Envelope */}
        <div className="relative w-full max-w-[460px] mx-auto mb-8 animate-gentle-float">
          {/* Envelope outer shadow & body */}
          <div
            className="relative rounded-[28px] paper-texture border border-[#B76E79]/30 shadow-[0_28px_65px_-20px_rgba(99,59,72,0.28)] pt-12 pb-10 px-6 sm:px-10 overflow-hidden"
            style={{ perspective: '1100px' }}
          >
            {/* Delicate floral corners */}
            <FloralCornerSprig className="w-16 h-16 absolute top-1 left-1 opacity-75" />
            <FloralCornerSprig className="w-16 h-16 absolute bottom-1 right-1 rotate-180 opacity-75" />

            {/* Top Envelope Flap */}
            <div
              aria-hidden="true"
              className="absolute top-0 left-0 right-0 h-28 origin-top transition-transform duration-700 ease-out pointer-events-none"
              style={{
                transform: isOpened ? 'rotateX(165deg)' : 'rotateX(0deg)',
                transformStyle: 'preserve-3d',
              }}
            >
              <svg viewBox="0 0 460 120" preserveAspectRatio="none" className="w-full h-full">
                <path
                  d="M0 0 L460 0 L230 112 Z"
                  fill="#FADCE5"
                  fillOpacity="0.78"
                  stroke="#B76E79"
                  strokeOpacity="0.35"
                  strokeWidth="1.2"
                />
              </svg>
            </div>

            {/* Rose Gold Wax Seal */}
            <div
              className={`relative z-20 mx-auto mb-6 w-16 h-16 rounded-full flex items-center justify-center transition-all duration-700 ${
                isOpened ? 'scale-125 opacity-0 -translate-y-4' : 'scale-100 opacity-100'
              }`}
              aria-hidden="true"
            >
              <div className="absolute inset-0 rounded-full bg-gradient-to-br from-[#d48e98] via-[#B76E79] to-[#8f4c57] shadow-[0_8px_20px_rgba(99,59,72,0.35)] border-2 border-[#E5C9AA]/75" />
              <div className="relative w-12 h-12 rounded-full border border-[#FFF5F7]/45 flex items-center justify-center">
                <span className="font-script text-2xl text-[#FFF5F7] drop-shadow-xs">2</span>
              </div>
            </div>

            {/* Envelope Front Text OR Unfolded Handwritten Keepsake Note */}
            {stage === 'revealed' ? (
              <div className="relative z-10 py-3 px-2 transition-all duration-700">
                <p className="font-script text-3xl sm:text-4xl text-[#B76E79] mb-3">
                  For you, my love
                </p>
                <p className="font-serif-display italic text-xl sm:text-2xl text-[#432633] leading-relaxed mb-4">
                  “{ANNIVERSARY_CONFIG.entrance.keepsakeNote}”
                </p>
                <p className="text-xs uppercase tracking-[0.22em] text-[#B76E79]">
                  Opening our story…
                </p>
              </div>
            ) : (
              <div className="relative z-10">
                <p className="font-script text-3xl sm:text-4xl text-[#B76E79] mb-2">
                  {ANNIVERSARY_CONFIG.entrance.salutation}
                </p>

                <h1
                  lang="my"
                  className="font-myanmar text-4xl sm:text-5xl font-semibold text-[#432633] mb-5 py-1"
                >
                  {ANNIVERSARY_CONFIG.nickname}
                </h1>

                <p className="text-sm sm:text-base text-[#633B48]/90 leading-relaxed max-w-sm mx-auto mb-7">
                  {ANNIVERSARY_CONFIG.entrance.supportingText}
                </p>

                {/* Primary CTA */}
                <button
                  type="button"
                  onClick={handleOpen}
                  disabled={stage !== 'sealed'}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-8 py-3.5 bg-gradient-to-r from-[#B76E79] to-[#a35a66] hover:from-[#a85e69] hover:to-[#914c57] text-white font-medium text-sm sm:text-base tracking-wide shadow-[0_12px_28px_-8px_rgba(183,110,121,0.6)] hover:shadow-[0_16px_34px_-8px_rgba(183,110,121,0.75)] transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                >
                  {ANNIVERSARY_CONFIG.entrance.openButtonLabel}
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Audio preference toggle before entering */}
        <button
          type="button"
          onClick={() => setPlayMusicOnOpen((prev) => !prev)}
          className="inline-flex items-center gap-2 text-xs sm:text-sm text-[#633B48]/80 hover:text-[#432633] px-4 py-2 rounded-full bg-white/55 border border-[#B76E79]/15 transition-colors cursor-pointer"
        >
          {playMusicOnOpen ? (
            <Volume2 className="w-4 h-4 text-[#B76E79]" />
          ) : (
            <VolumeX className="w-4 h-4 text-[#633B48]/60" />
          )}
          <span>
            {playMusicOnOpen ? 'Background music: On when opened' : 'Background music: Muted'}
          </span>
        </button>
      </div>
    </section>
  );
};

import React, { useEffect, useState } from 'react';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { useReducedMotion } from '../hooks/useReducedMotion';

interface LoadingScreenProps {
  onComplete: () => void;
}

/**
 * Chapter 1 — Preparing Your Surprise
 * Soft ivory loading screen with animated rose-gold outline heart and gentle fading text.
 * Transitions immediately once hero image & fonts are ready (without artificial multi-second delays).
 */
export const LoadingScreen: React.FC<LoadingScreenProps> = ({ onComplete }) => {
  const [messageIndex, setMessageIndex] = useState(0);
  const [fadingOut, setFadingOut] = useState(false);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    let finished = false;

    const finishLoading = () => {
      if (finished) return;
      finished = true;
      setFadingOut(true);
      window.setTimeout(() => {
        onComplete();
      }, reducedMotion ? 120 : 480);
    };

    // Cycle messages gently while assets load
    const msgTimer1 = window.setTimeout(() => setMessageIndex(1), 420);
    const msgTimer2 = window.setTimeout(() => setMessageIndex(2), 880);

    // Preload hero image & fonts concurrently
    const preloadHero = new Promise<void>((resolve) => {
      const img = new Image();
      img.onload = () => resolve();
      img.onerror = () => resolve();
      img.src = ANNIVERSARY_CONFIG.photos.hero.src;
    });

    const fontsReady =
      typeof document !== 'undefined' && document.fonts
        ? document.fonts.ready.then(() => undefined).catch(() => undefined)
        : Promise.resolve();

    const minReadableWindow = new Promise<void>((resolve) => {
      window.setTimeout(resolve, reducedMotion ? 220 : 1280);
    });

    // Hard safety cap so slow font networks never stall entrance
    const safetyCap = window.setTimeout(finishLoading, 2400);

    Promise.all([preloadHero, fontsReady, minReadableWindow]).then(() => {
      window.clearTimeout(safetyCap);
      finishLoading();
    });

    return () => {
      finished = true;
      window.clearTimeout(msgTimer1);
      window.clearTimeout(msgTimer2);
      window.clearTimeout(safetyCap);
    };
  }, [onComplete, reducedMotion]);

  const currentMessage = ANNIVERSARY_CONFIG.loadingMessages[messageIndex];
  const hasBurmese = currentMessage.includes(ANNIVERSARY_CONFIG.nickname);

  return (
    <div
      role="status"
      aria-live="polite"
      className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FFF5F7] px-6 transition-opacity duration-500 ${
        fadingOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
    >
      {/* Subtle ambient glow */}
      <div
        aria-hidden="true"
        className="absolute w-72 h-72 rounded-full bg-[#FADCE5]/65 blur-3xl animate-breathing-glow"
      />

      {/* Glowing minimal particles */}
      {!reducedMotion && (
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden pointer-events-none">
          <span className="absolute top-[28%] left-[24%] w-1.5 h-1.5 rounded-full bg-[#E5C9AA] animate-ping" />
          <span className="absolute top-[36%] right-[26%] w-2 h-2 rounded-full bg-[#E8A9BE]/70 animate-pulse" />
          <span className="absolute bottom-[30%] left-[42%] w-1.5 h-1.5 rounded-full bg-[#B76E79]/50 animate-pulse" />
        </div>
      )}

      <div className="relative flex flex-col items-center text-center max-w-md">
        {/* Rose gold outline heart */}
        <svg
          viewBox="0 0 80 74"
          className="w-16 h-16 sm:w-20 sm:h-20 mb-7 text-[#B76E79] animate-heart-pulse"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M40 66C40 66 10 47.2 10 24.5C10 14.8 17.6 7 27.1 7C32.8 7 37.8 9.9 40 14.4C42.2 9.9 47.2 7 52.9 7C62.4 7 70 14.8 70 24.5C70 47.2 40 66 40 66Z"
            stroke="currentColor"
            strokeWidth="1.7"
            fill="#FADCE5"
            fillOpacity="0.32"
          />
          <path
            d="M40 58C40 58 17 42.8 17 25C17 18.4 22.1 13 28.6 13C32.7 13 36.4 15.2 38.4 18.7"
            stroke="#E5C9AA"
            strokeWidth="1.1"
            strokeLinecap="round"
          />
        </svg>

        <p
          key={messageIndex}
          className={`font-serif-display text-2xl sm:text-3xl text-[#633B48] tracking-wide transition-opacity duration-500 ${
            hasBurmese ? 'leading-relaxed' : ''
          }`}
        >
          {hasBurmese ? (
            <>
              Just for you,{' '}
              <span className="font-myanmar text-[#B76E79] font-medium" lang="my">
                {ANNIVERSARY_CONFIG.nickname}
              </span>
              .
            </>
          ) : (
            currentMessage
          )}
        </p>

        <div className="mt-6 flex items-center gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((dot) => (
            <span
              key={dot}
              className={`h-1.5 rounded-full transition-all duration-300 ${
                dot <= messageIndex ? 'w-5 bg-[#B76E79]' : 'w-1.5 bg-[#E8A9BE]/60'
              }`}
            />
          ))}
        </div>
      </div>
    </div>
  );
};

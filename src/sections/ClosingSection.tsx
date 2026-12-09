import React from 'react';
import { ArrowUp, Heart, RotateCcw } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { SafeImage } from '../components/SafeImage';
import { FloralDivider } from '../components/FloralAccent';
import { SignatureSvg } from '../components/SignatureSvg';

interface ClosingSectionProps {
  onReplay: () => void;
}

/**
 * Chapter 11 — Today, Tomorrow, Always
 * Peaceful ivory & pastel pink closing tribute with Burmese commitment message,
 * signature, replay, back-to-top, and minimalist footer.
 */
export const ClosingSection: React.FC<ClosingSectionProps> = ({ onReplay }) => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer
      id="closing"
      className="relative pt-24 pb-16 px-4 sm:px-6 bg-gradient-to-b from-[#26111b] via-[#FADCE5]/45 to-[#FFF5F7]"
    >
      <div className="max-w-3xl mx-auto">
        <div className="glass-ivory rounded-[36px] p-7 sm:p-12 md:p-14 text-center shadow-2xl border border-[#B76E79]/30">
          {/* Closing personal photograph */}
          <div className="max-w-md mx-auto mb-9 rounded-3xl overflow-hidden border border-[#E5C9AA]/70 shadow-lg aspect-[16/10] bg-[#FFF5F7]">
            <SafeImage
              src={ANNIVERSARY_CONFIG.photos.closing.src}
              alt={ANNIVERSARY_CONFIG.photos.closing.alt}
              objectPosition={ANNIVERSARY_CONFIG.photos.closing.objectPosition}
              className="w-full h-full object-cover"
            />
          </div>

          <p className="font-serif-display text-2xl sm:text-3xl text-[#432633] leading-snug">
            {ANNIVERSARY_CONFIG.closing.leadLine}
          </p>
          <p className="mt-3 text-sm sm:text-base text-[#633B48]/90 max-w-lg mx-auto leading-relaxed">
            {ANNIVERSARY_CONFIG.closing.subLine}
          </p>

          <FloralDivider className="my-8" />

          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#432633] tracking-tight">
            {ANNIVERSARY_CONFIG.closing.headline}
          </h2>

          {/* Burmese commitment message */}
          <div className="mt-7 rounded-3xl bg-[#FFF5F7]/90 border border-[#B76E79]/25 p-5 sm:p-7 max-w-2xl mx-auto">
            <p
              lang="my"
              className="font-myanmar text-base sm:text-lg text-[#432633] leading-[2.05]"
            >
              “{ANNIVERSARY_CONFIG.closing.burmeseMessage}”
            </p>
          </div>

          <p className="mt-7 font-serif-display italic text-xl sm:text-2xl text-[#633B48]">
            {ANNIVERSARY_CONFIG.closing.loveLine}
          </p>

          <div className="mt-8 flex flex-col items-center gap-4">
            <SignatureSvg text={ANNIVERSARY_CONFIG.closing.signatureText} />

            <div className="flex items-center gap-2 text-[#B76E79]">
              <Heart className="w-5 h-5 fill-[#B76E79]/35 animate-heart-pulse" />
              <span className="text-xs uppercase tracking-[0.26em] text-[#633B48] font-medium">
                {ANNIVERSARY_CONFIG.anniversaryDateDisplay}
              </span>
            </div>
          </div>

          {/* Replay & Back to Top */}
          <div className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <button
              type="button"
              onClick={onReplay}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 bg-[#B76E79] hover:bg-[#a25a65] text-white text-sm font-medium tracking-wide shadow-md transition-all hover:-translate-y-0.5 cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" />
              {ANNIVERSARY_CONFIG.closing.replayLabel}
            </button>

            <button
              type="button"
              onClick={scrollToTop}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 bg-white/85 hover:bg-[#FADCE5]/60 text-[#432633] border border-[#B76E79]/30 text-sm font-medium tracking-wide transition-colors cursor-pointer"
            >
              <ArrowUp className="w-4 h-4" />
              {ANNIVERSARY_CONFIG.closing.backToTopLabel}
            </button>
          </div>
        </div>

        {/* Minimalist Footer */}
        <p className="mt-10 text-center text-xs sm:text-sm text-[#633B48]/85 pb-20 sm:pb-12">
          Made with love, especially for my{' '}
          <span lang="my" className="font-myanmar font-medium text-[#B76E79]">
            {ANNIVERSARY_CONFIG.nickname}
          </span>
        </p>
      </div>
    </footer>
  );
};

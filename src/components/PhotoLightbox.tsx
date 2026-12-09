import React, { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { MemoryPhoto } from '../config/memories';

interface PhotoLightboxProps {
  photos: MemoryPhoto[];
  activeIndex: number | null;
  onClose: () => void;
  onChangeIndex: (nextIndex: number) => void;
}

/**
 * Accessible full-screen photo lightbox supporting natural proportions,
 * keyboard navigation (Escape, Left, Right), and mobile swipe gestures.
 */
export const PhotoLightbox: React.FC<PhotoLightboxProps> = ({
  photos,
  activeIndex,
  onClose,
  onChangeIndex,
}) => {
  const touchStartX = useRef<number | null>(null);

  const isOpen = activeIndex !== null && activeIndex >= 0 && activeIndex < photos.length;
  const activePhoto = isOpen ? photos[activeIndex] : null;

  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      } else if (e.key === 'ArrowRight') {
        onChangeIndex((activeIndex + 1) % photos.length);
      } else if (e.key === 'ArrowLeft') {
        onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [activeIndex, isOpen, onChangeIndex, onClose, photos.length]);

  if (!isOpen || activePhoto === null || activeIndex === null) return null;

  const goPrev = () => onChangeIndex((activeIndex - 1 + photos.length) % photos.length);
  const goNext = () => onChangeIndex((activeIndex + 1) % photos.length);

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.changedTouches[0]?.clientX ?? null;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return;
    const endX = e.changedTouches[0]?.clientX ?? touchStartX.current;
    const delta = endX - touchStartX.current;
    touchStartX.current = null;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goNext();
      else goPrev();
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={activePhoto.alt}
      className="fixed inset-0 z-50 bg-[#231219]/92 backdrop-blur-md flex flex-col justify-between p-4 sm:p-6"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top bar */}
      <div
        className="flex items-center justify-between text-[#FFF5F7] max-w-6xl w-full mx-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <span className="text-xs sm:text-sm tracking-[0.2em] uppercase text-[#E5C9AA]">
          {activeIndex + 1} / {photos.length}
        </span>

        <button
          type="button"
          onClick={onClose}
          aria-label="Close photo lightbox"
          className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Main natural-proportion image stage */}
      <div
        className="relative flex-1 flex items-center justify-center my-3 max-w-6xl w-full mx-auto min-h-0"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous photograph"
          className="hidden sm:flex w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors mr-4 shrink-0 cursor-pointer"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <div className="relative max-h-full max-w-full flex items-center justify-center">
          <img
            src={activePhoto.src}
            alt={activePhoto.alt}
            className="max-h-[70dvh] sm:max-h-[75dvh] max-w-full w-auto h-auto object-contain rounded-2xl shadow-2xl border border-white/15"
          />
        </div>

        <button
          type="button"
          onClick={goNext}
          aria-label="Next photograph"
          className="hidden sm:flex w-12 h-12 rounded-full bg-white/10 hover:bg-white/20 text-white items-center justify-center transition-colors ml-4 shrink-0 cursor-pointer"
        >
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>

      {/* Bottom caption & mobile nav controls */}
      <div
        className="max-w-2xl w-full mx-auto text-center text-[#FFF5F7]"
        onClick={(e) => e.stopPropagation()}
      >
        {activePhoto.date && (
          <p className="text-xs uppercase tracking-[0.22em] text-[#E5C9AA] mb-1">
            {activePhoto.date}
          </p>
        )}
        <p className="font-serif-display text-lg sm:text-2xl italic text-[#FFF5F7]">
          {activePhoto.caption}
        </p>

        <div className="flex sm:hidden items-center justify-center gap-6 mt-3">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous photograph"
            className="w-11 h-11 rounded-full bg-white/12 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <span className="text-xs text-[#E8A9BE]">Swipe or tap</span>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next photograph"
            className="w-11 h-11 rounded-full bg-white/12 text-white flex items-center justify-center cursor-pointer"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  );
};

import React, { useRef } from 'react';
import { ChevronLeft, ChevronRight, Film } from 'lucide-react';
import type { MemoryPhoto } from '../config/memories';
import { SafeImage } from './SafeImage';

interface PhotoFilmstripProps {
  photos: MemoryPhoto[];
  onSelectPhoto: (photo: MemoryPhoto) => void;
}

/**
 * Horizontal cinema-reel filmstrip gallery with manual controls & touch swipe.
 */
export const PhotoFilmstrip: React.FC<PhotoFilmstripProps> = ({ photos, onSelectPhoto }) => {
  const scrollerRef = useRef<HTMLDivElement | null>(null);

  const scrollByAmount = (direction: 'prev' | 'next') => {
    const el = scrollerRef.current;
    if (!el) return;
    const step = Math.min(el.clientWidth * 0.78, 520);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  return (
    <div className="relative">
      <div className="flex items-center justify-between mb-5 px-1">
        <div className="flex items-center gap-2.5 text-[#633B48]">
          <Film className="w-4 h-4 text-[#B76E79]" />
          <span className="text-xs uppercase tracking-[0.22em] font-medium text-[#B76E79]">
            Cinematic Photo Film
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => scrollByAmount('prev')}
            aria-label="Scroll filmstrip left"
            className="w-10 h-10 rounded-full glass-ivory flex items-center justify-center text-[#633B48] hover:bg-[#FADCE5]/70 transition-colors cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={() => scrollByAmount('next')}
            aria-label="Scroll filmstrip right"
            className="w-10 h-10 rounded-full glass-ivory flex items-center justify-center text-[#633B48] hover:bg-[#FADCE5]/70 transition-colors cursor-pointer"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Filmstrip reel */}
      <div className="rounded-3xl bg-[#432633] p-4 sm:p-6 shadow-xl border border-[#B76E79]/30">
        {/* Top sprocket strip */}
        <div className="flex justify-between gap-3 mb-3 opacity-35 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, idx) => (
            <span key={idx} className="w-4 h-2.5 rounded-[3px] bg-[#FFF5F7] shrink-0" />
          ))}
        </div>

        <div
          ref={scrollerRef}
          className="flex gap-4 sm:gap-5 overflow-x-auto no-scrollbar snap-x snap-mandatory py-1"
        >
          {photos.map((photo, index) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => onSelectPhoto(photo)}
              className="group relative snap-center shrink-0 w-[230px] sm:w-[270px] rounded-2xl overflow-hidden bg-[#2b151e] border border-[#E5C9AA]/25 text-left cursor-pointer focus-visible:ring-2 focus-visible:ring-[#E5C9AA]"
            >
              <div className="aspect-[4/5] w-full overflow-hidden">
                <SafeImage
                  src={photo.src}
                  fallbackSrc={photo.originalSrc}
                  alt={photo.alt}
                  objectPosition={photo.objectPosition}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#241118]/85 via-transparent to-transparent pointer-events-none" />
              <div className="absolute bottom-0 left-0 right-0 p-3.5 text-[#FFF5F7]">
                <span className="text-[10px] uppercase tracking-[0.2em] text-[#E5C9AA] block mb-1">
                  Frame {String(index + 1).padStart(2, '0')}
                </span>
                <p className="text-xs sm:text-sm font-serif-display italic leading-snug line-clamp-2">
                  {photo.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        {/* Bottom sprocket strip */}
        <div className="flex justify-between gap-3 mt-3 opacity-35 overflow-hidden" aria-hidden="true">
          {Array.from({ length: 18 }).map((_, idx) => (
            <span key={idx} className="w-4 h-2.5 rounded-[3px] bg-[#FFF5F7] shrink-0" />
          ))}
        </div>
      </div>
    </div>
  );
};

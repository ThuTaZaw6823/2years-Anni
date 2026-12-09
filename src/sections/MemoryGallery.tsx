import React, { useMemo, useState } from 'react';
import { Camera } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { MEMORIES, type MemoryPhoto } from '../config/memories';
import { SafeImage } from '../components/SafeImage';
import { FloralDivider } from '../components/FloralAccent';
import { PhotoFilmstrip } from '../components/PhotoFilmstrip';
import { PhotoLightbox } from '../components/PhotoLightbox';

/**
 * Chapter 6 — Our Beautiful Memories
 * Combines 4 complementary experiences:
 * 1) Cinematic Photo Filmstrip
 * 2) Polaroid Memory Collection
 * 3) Full-Screen Photo Storytelling spreads
 * 4) Interactive Masonry/Editorial Photo Gallery + Lightbox
 */
export const MemoryGallery: React.FC = () => {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filmstripPhotos = useMemo(() => MEMORIES.filter((m) => m.inFilmstrip), []);
  const polaroidPhotos = useMemo(() => MEMORIES.filter((m) => m.inPolaroids), []);
  const storytellingPhotos = useMemo(() => MEMORIES.filter((m) => m.inStorytelling), []);
  const galleryPhotos = useMemo(() => MEMORIES.filter((m) => m.inGallery), []);

  const openPhotoInLightbox = (photo: MemoryPhoto) => {
    const idx = MEMORIES.findIndex((item) => item.id === photo.id);
    setLightboxIndex(idx >= 0 ? idx : 0);
  };

  return (
    <section
      id="memories"
      className="relative py-20 sm:py-28 px-4 sm:px-6 bg-gradient-to-b from-[#FFF5F7] via-[#FADCE5]/30 to-[#FFF5F7]"
    >
      <div className="max-w-6xl mx-auto">
        {/* Heading */}
        <div className="text-center max-w-2xl mx-auto mb-14 sm:mb-20">
          <span className="inline-block text-xs uppercase tracking-[0.28em] text-[#B76E79] font-medium mb-3">
            Chapter Six
          </span>
          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl font-semibold text-[#432633]">
            {ANNIVERSARY_CONFIG.memoriesSection.heading}
          </h2>
          <p className="mt-3 font-serif-display italic text-xl sm:text-2xl text-[#633B48]/90">
            {ANNIVERSARY_CONFIG.memoriesSection.subtitle}
          </p>
          <FloralDivider className="mt-6" />
        </div>

        {/* 1. Cinematic Photo Film */}
        <div className="mb-20 sm:mb-24">
          <PhotoFilmstrip photos={filmstripPhotos} onSelectPhoto={openPhotoInLightbox} />
        </div>

        {/* 2. Polaroid Memory Collection */}
        <div className="mb-20 sm:mb-28">
          <div className="text-center mb-10">
            <span className="text-xs uppercase tracking-[0.24em] text-[#B76E79] font-medium">
              Polaroid Keepsakes
            </span>
            <h3 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#432633] mt-2">
              Moments Printed in Ivory
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7 sm:gap-9 max-w-5xl mx-auto">
            {polaroidPhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => openPhotoInLightbox(photo)}
                style={{ transform: `rotate(${photo.polaroidTilt ?? 0}deg)` }}
                className="group bg-white p-3.5 pb-6 rounded-xl shadow-[0_18px_38px_-14px_rgba(99,59,72,0.22)] border border-[#E5C9AA]/45 text-left transition-all duration-500 hover:rotate-0 hover:-translate-y-2 hover:shadow-[0_24px_48px_-14px_rgba(99,59,72,0.3)] cursor-pointer"
              >
                <div className="aspect-[4/5] w-full overflow-hidden rounded-md bg-[#FFF5F7]">
                  <SafeImage
                    src={photo.src}
                    fallbackSrc={photo.originalSrc}
                    alt={photo.alt}
                    objectPosition={photo.objectPosition}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="pt-4 px-1 text-center">
                  <p className="font-script text-2xl sm:text-[26px] text-[#432633] leading-snug">
                    {photo.caption}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* 3. Full-Screen Photo Storytelling */}
        <div className="mb-20 sm:mb-28 space-y-10 sm:space-y-14">
          <div className="text-center">
            <span className="text-xs uppercase tracking-[0.24em] text-[#B76E79] font-medium">
              Editorial Storytelling
            </span>
            <h3 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#432633] mt-2">
              Pages From Our Story
            </h3>
          </div>

          {storytellingPhotos.map((photo, index) => {
            const reverse = index % 2 === 1;
            return (
              <div
                key={photo.id}
                className="glass-ivory rounded-[32px] overflow-hidden shadow-xl grid grid-cols-1 lg:grid-cols-12 items-center"
              >
                <div
                  className={`lg:col-span-7 relative aspect-[4/3] sm:aspect-[16/11] w-full overflow-hidden ${
                    reverse ? 'lg:order-2' : ''
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => openPhotoInLightbox(photo)}
                    aria-label={`View larger photograph: ${photo.alt}`}
                    className="block w-full h-full cursor-pointer group"
                  >
                    <SafeImage
                      src={photo.src}
                      fallbackSrc={photo.originalSrc}
                      alt={photo.alt}
                      objectPosition={photo.objectPosition}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                  </button>
                </div>

                <div className={`lg:col-span-5 p-7 sm:p-10 lg:p-12 ${reverse ? 'lg:order-1' : ''}`}>
                  <span className="text-xs uppercase tracking-[0.25em] text-[#B76E79] font-medium">
                    Story Spread 0{index + 1}
                  </span>
                  <h4 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#432633] mt-2 mb-4 leading-tight">
                    {photo.storyTitle}
                  </h4>
                  <p className="text-sm sm:text-base text-[#633B48]/90 leading-relaxed mb-5">
                    {photo.storyText}
                  </p>
                  <p className="font-serif-display italic text-lg text-[#B76E79]">
                    “{photo.caption}”
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* 4. Interactive Editorial Masonry Photo Gallery */}
        <div>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-8">
            <div>
              <span className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#B76E79] font-medium">
                <Camera className="w-3.5 h-3.5" />
                Complete Memory Album
              </span>
              <h3 className="font-serif-display text-3xl sm:text-4xl font-semibold text-[#432633] mt-1">
                Every Picture With You
              </h3>
            </div>
            <p className="text-xs sm:text-sm text-[#633B48]/75">
              Tap any photograph to view full screen
            </p>
          </div>

          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5 space-y-5">
            {galleryPhotos.map((photo) => {
              const aspectClass =
                photo.aspectRatio === 'landscape'
                  ? 'aspect-[4/3]'
                  : photo.aspectRatio === 'square'
                  ? 'aspect-square'
                  : 'aspect-[3/4]';

              return (
                <button
                  key={photo.id}
                  type="button"
                  onClick={() => openPhotoInLightbox(photo)}
                  className="group relative w-full break-inside-avoid rounded-3xl overflow-hidden bg-white p-2 shadow-md hover:shadow-xl border border-[#B76E79]/20 transition-all duration-300 hover:-translate-y-1 text-left cursor-pointer"
                >
                  <div className={`relative w-full ${aspectClass} rounded-2xl overflow-hidden bg-[#FFF5F7]`}>
                    <SafeImage
                      src={photo.src}
                      fallbackSrc={photo.originalSrc}
                      alt={photo.alt}
                      objectPosition={photo.objectPosition}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2c151f]/75 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                    <div className="absolute bottom-0 left-0 right-0 p-4 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                      <p className="font-serif-display italic text-base leading-snug">
                        {photo.caption}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox */}
      <PhotoLightbox
        photos={MEMORIES}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onChangeIndex={setLightboxIndex}
      />
    </section>
  );
};

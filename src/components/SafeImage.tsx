import React, { useState } from 'react';
import { Heart } from 'lucide-react';

interface SafeImageProps {
  src: string;
  fallbackSrc?: string;
  alt: string;
  className?: string;
  objectPosition?: string;
  loading?: 'eager' | 'lazy';
  decoding?: 'async' | 'sync' | 'auto';
  draggable?: boolean;
}

/**
 * Image component with graceful fallback if a personal photo path is missing
 * and clean object-position support so faces are never awkwardly cropped.
 */
export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  fallbackSrc,
  alt,
  className = '',
  objectPosition = '50% 30%',
  loading = 'lazy',
  decoding = 'async',
  draggable = false,
}) => {
  const [currentSrc, setCurrentSrc] = useState(src);
  const [hasFailed, setHasFailed] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  const handleError = () => {
    if (fallbackSrc && currentSrc !== fallbackSrc) {
      setCurrentSrc(fallbackSrc);
      return;
    }
    setHasFailed(true);
  };

  if (hasFailed) {
    return (
      <div
        role="img"
        aria-label={alt}
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#FADCE5]/70 via-[#FFF5F7] to-[#E8A9BE]/40 text-[#633B48]/70 p-4 text-center ${className}`}
      >
        <Heart className="w-6 h-6 text-[#B76E79] mb-2 opacity-75" strokeWidth={1.5} />
        <span className="font-serif-display text-sm italic">A cherished memory</span>
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      decoding={decoding}
      draggable={draggable}
      onLoad={() => setIsLoaded(true)}
      onError={handleError}
      style={{ objectPosition }}
      className={`transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'} ${className}`}
    />
  );
};

/**
 * Personal Memory Photographs Configuration
 *
 * Notice: No fictional dates or locations are invented here.
 * You can add an optional `date` (e.g. "March 2025") or customize any
 * caption or `objectPosition` (CSS object-position) at any time.
 */

import { assetPath } from '../utils/assetPath';

export interface MemoryPhoto {
  id: string;
  src: string;
  originalSrc: string;
  alt: string;
  caption: string;
  /** Optional confirmed date — leave undefined if unknown */
  date?: string;
  aspectRatio: 'portrait' | 'landscape' | 'square';
  /** Tuned focal point so faces are never cropped awkwardly */
  objectPosition: string;
  inFilmstrip?: boolean;
  inPolaroids?: boolean;
  polaroidTilt?: number;
  inStorytelling?: boolean;
  storyTitle?: string;
  storyText?: string;
  inGallery?: boolean;
}

export const MEMORIES: MemoryPhoto[] = [
  {
    id: 'mem-15',
    src: assetPath('images/memories/15-couple-close.jpg'),
    originalSrc: assetPath('images/originals/15-couple-close.jpg'),
    alt: 'Close portrait of us smiling warmly together',
    caption: 'Right beside you is always my favorite place.',
    aspectRatio: 'landscape',
    objectPosition: '50% 28%',
    inFilmstrip: true,
    inPolaroids: true,
    polaroidTilt: -2.4,
    inGallery: true,
  },
  {
    id: 'mem-04',
    src: assetPath('images/memories/04-couple-embrace.jpg'),
    originalSrc: assetPath('images/originals/04-couple-embrace.jpg'),
    alt: 'A tender embrace framed against soft pink',
    caption: 'In your arms, everything else slows down.',
    aspectRatio: 'landscape',
    objectPosition: '50% 35%',
    inFilmstrip: true,
    inStorytelling: true,
    storyTitle: 'Where Quiet Feels Like Home',
    storyText:
      'Some moments do not need a single word. Just holding you close says everything my heart has ever wanted to say.',
    inGallery: true,
  },
  {
    id: 'mem-11',
    src: assetPath('images/memories/11-sunset-coast.jpg'),
    originalSrc: assetPath('images/originals/11-sunset-coast.jpg'),
    alt: 'Seated by the water beneath a golden sunset sky',
    caption: 'Golden skies and peaceful horizons.',
    aspectRatio: 'portrait',
    objectPosition: '50% 38%',
    inFilmstrip: true,
    inPolaroids: true,
    polaroidTilt: 2.2,
    inStorytelling: true,
    storyTitle: 'Golden Light & Quiet Grace',
    storyText:
      'Even when the sky turns gold at the end of the day, my eyes still find their favorite light in you.',
    inGallery: true,
  },
  {
    id: 'mem-13',
    src: assetPath('images/memories/13-couple-cafe-smile.jpg'),
    originalSrc: assetPath('images/originals/13-couple-cafe-smile.jpg'),
    alt: 'Both of us smiling brightly together at a cozy table',
    caption: 'Warm smiles, quiet mornings, and us.',
    aspectRatio: 'landscape',
    objectPosition: '44% 26%',
    inFilmstrip: true,
    inPolaroids: true,
    polaroidTilt: -1.6,
    inGallery: true,
  },
  {
    id: 'mem-10',
    src: assetPath('images/memories/10-pink-roses.jpg'),
    originalSrc: assetPath('images/originals/10-pink-roses.jpg'),
    alt: 'Holding a bouquet of crimson roses in soft pastel pink',
    caption: 'Roses and gentle smiles worth keeping forever.',
    aspectRatio: 'portrait',
    objectPosition: '50% 20%',
    inFilmstrip: true,
    inPolaroids: true,
    polaroidTilt: 1.8,
    inGallery: true,
  },
  {
    id: 'mem-01',
    src: assetPath('images/memories/01-lakeside.jpg'),
    originalSrc: assetPath('images/originals/01-lakeside.jpg'),
    alt: 'Soft afternoon sunlight beside calm green water',
    caption: 'Sunlight, calm water, and a moment worth framing.',
    aspectRatio: 'portrait',
    objectPosition: '50% 24%',
    inFilmstrip: true,
    inGallery: true,
  },
  {
    id: 'mem-05',
    src: assetPath('images/memories/05-holding-close.jpg'),
    originalSrc: assetPath('images/originals/05-holding-close.jpg'),
    alt: 'Hand resting gently on a sleeve, walking close together',
    caption: 'Walking side by side through every season.',
    aspectRatio: 'landscape',
    objectPosition: '50% 45%',
    inFilmstrip: true,
    inStorytelling: true,
    storyTitle: 'Hand in Hand, Every Step',
    storyText:
      'It is the quiet gestures—a hand resting softly on my arm, walking in step—that turn ordinary days into memories I treasure.',
    inGallery: true,
  },
  {
    id: 'mem-08',
    src: assetPath('images/memories/08-couple-portrait.jpg'),
    originalSrc: assetPath('images/originals/08-couple-portrait.jpg'),
    alt: 'Smiling close together with laptop in front',
    caption: 'Simple moments together mean everything.',
    aspectRatio: 'portrait',
    objectPosition: '50% 16%',
    inGallery: true,
  },
  {
    id: 'mem-02',
    src: assetPath('images/memories/02-camera-candid.jpg'),
    originalSrc: assetPath('images/originals/02-camera-candid.jpg'),
    alt: 'Candid view holding up a compact digital camera',
    caption: 'Capturing the little scenes through your eyes.',
    aspectRatio: 'portrait',
    objectPosition: '50% 22%',
    inPolaroids: true,
    polaroidTilt: -2.1,
    inGallery: true,
  },
  {
    id: 'mem-03',
    src: assetPath('images/memories/03-roses-smile.jpg'),
    originalSrc: assetPath('images/originals/03-roses-smile.jpg'),
    alt: 'Soft smile behind a bouquet of red roses',
    caption: 'Roses fade, yet this smile stays forever.',
    aspectRatio: 'square',
    objectPosition: '50% 38%',
    inGallery: true,
  },
  {
    id: 'mem-06',
    src: assetPath('images/memories/06-playful-couple.jpg'),
    originalSrc: assetPath('images/originals/06-playful-couple.jpg'),
    alt: 'Playful filtered selfie of the two of us laughing together',
    caption: 'The silly laughs only we understand.',
    aspectRatio: 'portrait',
    objectPosition: '50% 26%',
    inFilmstrip: true,
    inPolaroids: true,
    polaroidTilt: 2.5,
    inGallery: true,
  },
  {
    id: 'mem-07',
    src: assetPath('images/memories/07-playful-solo.jpg'),
    originalSrc: assetPath('images/originals/07-playful-solo.jpg'),
    alt: 'Playful cute filtered selfie with striped shirt',
    caption: 'Even your goofiest moments make my day brighter.',
    aspectRatio: 'portrait',
    objectPosition: '50% 28%',
    inGallery: true,
  },
  {
    id: 'mem-09',
    src: assetPath('images/memories/09-cozy-portrait.jpg'),
    originalSrc: assetPath('images/originals/09-cozy-portrait.jpg'),
    alt: 'Cozy indoor candid portrait',
    caption: 'Soft quiet afternoons.',
    aspectRatio: 'landscape',
    objectPosition: '46% 24%',
    inGallery: true,
  },
  {
    id: 'mem-12',
    src: assetPath('images/memories/12-shy-mirror.jpg'),
    originalSrc: assetPath('images/originals/12-shy-mirror.jpg'),
    alt: 'Sweet shy mirror selfie with braided hair',
    caption: 'A shy smile caught in passing.',
    aspectRatio: 'portrait',
    objectPosition: '48% 24%',
    inFilmstrip: true,
    inGallery: true,
  },
  {
    id: 'mem-14',
    src: assetPath('images/memories/14-warm-mirror.jpg'),
    originalSrc: assetPath('images/originals/14-warm-mirror.jpg'),
    alt: 'Warm mirror selfie portrait',
    caption: 'Every glance feels gentle and familiar.',
    aspectRatio: 'portrait',
    objectPosition: '48% 26%',
    inGallery: true,
  },
];

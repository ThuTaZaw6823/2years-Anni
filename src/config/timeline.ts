/**
 * Relationship Timeline Configuration
 *
 * Five milestone chapters. Only attach specific photographs or videos to
 * dated milestone chapters once you confirm their exact context.
 */

import { assetPath } from '../utils/assetPath';

export interface TimelineChapter {
  id: string;
  chapterNumber: string;
  title: string;
  date?: string;
  description: string;
  /** Optional photo path (e.g. './images/memories/01-lakeside.jpg') */
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  /** Optional secondary photo for moment collages */
  secondaryImage?: string;
  secondaryImageAlt?: string;
  secondaryImagePosition?: string;
  /** Optional MP4/WebM clip path (e.g. './videos/our-moment.mp4') */
  video?: string;
  badgeText: string;
}

export const TIMELINE_CHAPTERS: TimelineChapter[] = [
  {
    id: 'chapter-01',
    chapterNumber: 'Chapter 01',
    title: 'Where It All Began',
    date: 'December 10, 2024',
    description: 'The beginning of our beautiful journey.',
    badgeText: 'Day One',
  },
  {
    id: 'chapter-02',
    chapterNumber: 'Chapter 02',
    title: 'Little Moments, Beautiful Memories',
    description: 'Our story continued, one precious moment at a time.',
    image: assetPath('images/memories/01-lakeside.jpg'),
    imageAlt: 'Peaceful sunlit afternoon by the water',
    imagePosition: '50% 24%',
    secondaryImage: assetPath('images/memories/06-playful-couple.jpg'),
    secondaryImageAlt: 'Laughing together in a playful moment',
    secondaryImagePosition: '50% 26%',
    badgeText: 'Everyday Magic',
  },
  {
    id: 'chapter-03',
    chapterNumber: 'Chapter 03',
    title: 'Our First Anniversary',
    date: 'December 10, 2025',
    description: 'One beautiful year together.',
    badgeText: '365 Days',
  },
  {
    id: 'chapter-04',
    chapterNumber: 'Chapter 04',
    title: 'Another Year of Us',
    description: 'More moments, more memories, more love.',
    image: assetPath('images/memories/10-pink-roses.jpg'),
    imageAlt: 'Holding a bouquet of red roses',
    imagePosition: '50% 20%',
    secondaryImage: assetPath('images/memories/12-shy-mirror.jpg'),
    secondaryImageAlt: 'Sweet candid mirror moment',
    secondaryImagePosition: '48% 24%',
    badgeText: 'Growing Together',
  },
  {
    id: 'chapter-05',
    chapterNumber: 'Chapter 05',
    title: 'Our Second Anniversary',
    date: 'December 10, 2026',
    description: 'Two years down, forever to go.',
    badgeText: '730 Days',
  },
];

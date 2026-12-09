/**
 * Central Anniversary Configuration
 * Edit personal messages, dates, nickname, music, and featured photos here
 * without touching any component code.
 */

import { assetPath } from '../utils/assetPath';

export interface MilestoneStat {
  id: string;
  value: number;
  label: string;
  suffix?: string;
}

export interface FeaturedPhoto {
  src: string;
  fallbackSrc?: string;
  alt: string;
  objectPosition: string;
}

export const ANNIVERSARY_CONFIG = {
  /** Exact Burmese affectionate nickname — keep spelling unchanged */
  nickname: 'ပေါက်စလေး',

  /** Optional display names (leave empty if you prefer to keep private) */
  partnerName: '',
  yourName: '',

  /** Website identity */
  siteTitle: 'To My ပေါက်စလေး — 730 Days of Us',
  tagline: 'Two Years of Us. A Lifetime to Go.',

  /** Relationship start timestamp (December 10, 2024 at 00:00 Asia/Bangkok) */
  startDateIso: '2024-12-10T00:00:00+07:00',
  timezoneLabel: 'Asia/Bangkok',
  startDateDisplay: 'December 10, 2024',
  anniversaryDateDisplay: 'December 10, 2026',
  dateRangeBanner: '10 DECEMBER 2024 — 10 DECEMBER 2026',
  compactDateRange: '10.12.2024 — 10.12.2026',

  /** Chapter 1: Loading Screen */
  loadingMessages: [
    'Preparing something special…',
    'For my favorite person.',
    'Just for you, ပေါက်စလေး.',
  ],

  /** Chapter 2: Sealed Envelope Entrance */
  entrance: {
    date: 'December 10, 2026',
    salutation: 'To My Dearest',
    supportingText:
      'Two years ago, our beautiful story began. Today, I made something special to celebrate us.',
    openButtonLabel: 'Open Our Love Story ♡',
    keepsakeNote:
      'Every chapter ahead belongs to us. Thank you for making these two years the sweetest part of my life.',
  },

  /** Chapter 3: Cinematic Hero */
  hero: {
    mainHeadline: '730 Days of Us.',
    secondaryHeadline: 'A Lifetime to Go.',
    personalGreeting: 'Happy 2nd Anniversary, ပေါက်စလေး.',
    supportingMessage:
      'Of all the beautiful things that have happened in my life, finding you will always be my favorite.',
    ctaLabel: 'Relive Our Story',
  },

  /** Chapter 4: Every Second With You */
  counter: {
    heading: 'Every Second With You Matters.',
    supportingMessage:
      'Since December 10, 2024, every second has been another part of our beautiful story.',
    milestonesHeading: 'Two-Year Milestone',
    liveHeading: 'Live Time Together',
    closingLine:
      'If I could live these moments again, I would still choose every single one with you, ပေါက်စလေး.',
    fixedMilestones: [
      { id: 'years', value: 2, label: 'Years' },
      { id: 'months', value: 24, label: 'Months' },
      { id: 'days', value: 730, label: 'Days' },
      { id: 'hours', value: 17520, label: 'Hours' },
      { id: 'minutes', value: 1051200, label: 'Minutes' },
      { id: 'seconds', value: 63072000, label: 'Seconds' },
    ] as MilestoneStat[],
  },

  /** Chapter 5: The Beginning of Our Story */
  nicknameStory: {
    heading: 'The Day Everything Began.',
    date: 'December 10, 2024',
    openingParagraph:
      'Two years ago, on this very day, we became more than just two people. We became us.',
    leadIn: 'And the first little name I called you was…',
    followUp: 'Just a little nickname, but it has become one of my favorite words.',
    burmeseMessage:
      'လွန်ခဲ့တဲ့ နှစ်နှစ်က ကြည်ရှင်းကို ပထမဆုံး စခေါ်ခဲ့တဲ့ နာမည်လေးက ပေါက်စလေး။ ဒီနေ့အထိလည်း အဲ့ဒီနာမည်လေးက ကိုယ့်အတွက် အမှတ်တရဖြစ်နေတုန်းပဲ။',
    /** Optional confirmed early relationship photo (leave undefined for typography centerpiece) */
    earlyStoryPhoto: undefined as FeaturedPhoto | undefined,
  },

  /** Chapter 6: Memories Section Copy */
  memoriesSection: {
    heading: 'A Thousand Little Moments.',
    subtitle: 'Some memories deserve to live forever.',
  },

  /** Chapter 9: One Last Surprise */
  secretSurprise: {
    leadLine: 'Wait, ပေါက်စလေး…',
    subLine: 'There is one more thing.',
    buttonLabel: 'Open Your Secret Surprise',
    secretMessage:
      'If there were a thousand different versions of my life, I would still hope to find you in every single one.',
    revealLine: "ပေါက်စလေး, I'd choose you. Again and again.",
  },

  /** Chapter 10: Fireworks Finale */
  finale: {
    mainTitle: 'HAPPY 2ND ANNIVERSARY',
    subtitle: 'My ပေါက်စလေး',
    lines: [
      '730 beautiful days.',
      'Countless precious memories.',
      'One extraordinary love.',
      'And a lifetime still ahead of us.',
    ],
    celebrateAgainLabel: 'Celebrate Again',
  },

  /** Chapter 11: Closing */
  closing: {
    leadLine: 'This Is Not the End of Our Story.',
    subLine: 'It is only the beginning of everything we still have to experience together.',
    headline: 'Today. Tomorrow. Always.',
    burmeseMessage:
      'ပေါက်စလေးနဲ့ အတူတူ နှစ်နှစ်ပြည့်မှသည် နောင်လာမယ့် နှစ်ပေါင်းများစွာအထိ အတူတူရှိသွားချင်တယ်။',
    loveLine: 'I love you, more than yesterday and less than tomorrow.',
    signatureText: 'Forever yours.',
    replayLabel: 'Replay Our Love Story',
    backToTopLabel: 'Back to Top',
    footerText: 'Made with love, especially for my ပေါက်စလေး',
  },

  /** Background Music Player Settings */
  music: {
    src: assetPath('music/our-song.mp3'),
    title: 'Our Song',
    defaultVolume: 0.45,
    letterDuckVolume: 0.16,
  },

  /** Key Featured Photographs */
  photos: {
    hero: {
      src: assetPath('images/hero/hero-couple.jpg'),
      fallbackSrc: assetPath('images/memories/15-couple-close.jpg'),
      alt: 'Both of us smiling warmly side by side',
      objectPosition: '50% 28%',
    } as FeaturedPhoto,
    letterAccent: {
      src: assetPath('images/memories/03-roses-smile.jpg'),
      alt: 'Warm smile holding a bouquet of red roses',
      objectPosition: '50% 38%',
    } as FeaturedPhoto,
    surprise: {
      src: assetPath('images/surprise/secret-embrace.jpg'),
      fallbackSrc: assetPath('images/memories/04-couple-embrace.jpg'),
      alt: 'Holding each other in a tender embrace against a pink backdrop',
      objectPosition: '50% 35%',
    } as FeaturedPhoto,
    finale: {
      src: assetPath('images/memories/13-couple-cafe-smile.jpg'),
      alt: 'Smiling together at a cozy cafe table',
      objectPosition: '44% 26%',
    } as FeaturedPhoto,
    closing: {
      src: assetPath('images/memories/05-holding-close.jpg'),
      alt: 'Arm in arm, holding close together',
      objectPosition: '50% 45%',
    } as FeaturedPhoto,
  },
} as const;

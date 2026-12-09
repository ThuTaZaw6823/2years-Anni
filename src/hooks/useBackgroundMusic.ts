import { useCallback, useEffect, useRef, useState } from 'react';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';
import { RomanticPianoSynth } from '../utils/romanticPianoSynth';

export type MusicSourceMode = 'file' | 'synth';

export interface MusicController {
  isPlaying: boolean;
  isMuted: boolean;
  volume: number;
  isDucked: boolean;
  isUnavailable: boolean;
  sourceMode: MusicSourceMode;
  statusMessage: string | null;
  playWithFadeIn: () => Promise<void>;
  pauseWithFadeOut: () => void;
  togglePlay: () => Promise<void>;
  toggleMute: () => void;
  setVolume: (val: number) => void;
  setDucked: (ducked: boolean) => void;
}

/**
 * Global background music hook:
 * - Priority 1: User-supplied audio file at public/music/our-song.mp3
 * - Priority 2: Built-in RomanticPianoSynth (Web Audio API) automatic fallback
 * - Single persistent playback instance (never duplicates audio)
 * - Smooth fade-in, fade-out, and Love Letter volume ducking
 */
export function useBackgroundMusic(): MusicController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const synthRef = useRef<RomanticPianoSynth | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const fileUnavailableRef = useRef(false);
  const activeBackendRef = useRef<MusicSourceMode>('file');

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [volume, setVolumeState] = useState<number>(ANNIVERSARY_CONFIG.music.defaultVolume);
  const [isDucked, setIsDuckedState] = useState(false);
  const [isUnavailable, setIsUnavailable] = useState(false);
  const [sourceMode, setSourceMode] = useState<MusicSourceMode>('file');
  const [statusMessage, setStatusMessage] = useState<string | null>(null);

  const volumeRef = useRef(volume);
  const isMutedRef = useRef(isMuted);
  const isDuckedRef = useRef(isDucked);
  const isPlayingRef = useRef(isPlaying);

  volumeRef.current = volume;
  isMutedRef.current = isMuted;
  isDuckedRef.current = isDucked;
  isPlayingRef.current = isPlaying;

  const getEffectiveTargetVolume = useCallback(() => {
    if (isMutedRef.current) return 0;
    if (isDuckedRef.current) {
      return Math.min(volumeRef.current, ANNIVERSARY_CONFIG.music.letterDuckVolume);
    }
    return volumeRef.current;
  }, []);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  const animateFileVolumeTo = useCallback(
    (target: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) {
        onComplete?.();
        return;
      }

      cancelFade();
      const clampedTarget = Math.max(0, Math.min(1, target));
      const startVolume = audio.volume;
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = durationMs <= 0 ? 1 : Math.min(1, elapsed / durationMs);
        const eased = 1 - Math.pow(1 - progress, 2);
        audio.volume = Math.max(0, Math.min(1, startVolume + (clampedTarget - startVolume) * eased));

        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onComplete?.();
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const getOrCreateSynth = useCallback(() => {
    if (!synthRef.current) {
      synthRef.current = new RomanticPianoSynth();
    }
    return synthRef.current;
  }, []);

  useEffect(() => {
    let cancelled = false;
    const audio = new Audio(ANNIVERSARY_CONFIG.music.src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0;

    const markFileMissing = () => {
      if (cancelled) return;
      fileUnavailableRef.current = true;
      activeBackendRef.current = 'synth';
      setSourceMode('synth');
    };

    const handleError = () => {
      markFileMissing();
    };

    const handleEnded = () => {
      if (activeBackendRef.current === 'file') {
        setIsPlaying(false);
      }
    };

    audio.addEventListener('error', handleError);
    audio.addEventListener('ended', handleEnded);
    audioRef.current = audio;

    // Pre-check whether our-song.mp3 actually exists (handles dev servers that serve HTML fallback)
    fetch(ANNIVERSARY_CONFIG.music.src, { method: 'HEAD' })
      .then((res) => {
        if (cancelled) return;
        const contentType = res.headers.get('content-type') || '';
        if (!res.ok || contentType.includes('text/html')) {
          markFileMissing();
        }
      })
      .catch(() => {
        markFileMissing();
      });

    return () => {
      cancelled = true;
      cancelFade();
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
      audio.pause();
      audio.removeEventListener('error', handleError);
      audio.removeEventListener('ended', handleEnded);
      audioRef.current = null;

      if (synthRef.current) {
        synthRef.current.dispose();
        synthRef.current = null;
      }
    };
  }, [cancelFade]);

  const showTransientStatus = useCallback((msg: string) => {
    setStatusMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setStatusMessage(null);
      toastTimerRef.current = null;
    }, 3600);
  }, []);

  const startSynthPlayback = useCallback(async () => {
    try {
      const synth = getOrCreateSynth();
      activeBackendRef.current = 'synth';
      setSourceMode('synth');
      await synth.start(getEffectiveTargetVolume());
      setIsPlaying(true);
      setIsUnavailable(false);
      setStatusMessage(null);
    } catch {
      setIsPlaying(false);
      setIsUnavailable(true);
      showTransientStatus('Tap Play to enable background music');
    }
  }, [getEffectiveTargetVolume, getOrCreateSynth, showTransientStatus]);

  const playWithFadeIn = useCallback(async () => {
    if (fileUnavailableRef.current) {
      await startSynthPlayback();
      return;
    }

    const audio = audioRef.current;
    if (!audio) {
      await startSynthPlayback();
      return;
    }

    try {
      if (audio.paused) {
        audio.volume = 0;
        await audio.play();
      }
      activeBackendRef.current = 'file';
      setSourceMode('file');
      setIsPlaying(true);
      setIsUnavailable(false);
      setStatusMessage(null);
      animateFileVolumeTo(getEffectiveTargetVolume(), 1100);
    } catch {
      // File missing/corrupt or unsupported -> seamlessly use built-in romantic piano score
      fileUnavailableRef.current = true;
      await startSynthPlayback();
    }
  }, [animateFileVolumeTo, getEffectiveTargetVolume, startSynthPlayback]);

  const pauseWithFadeOut = useCallback(() => {
    if (activeBackendRef.current === 'synth') {
      synthRef.current?.pause(450);
      setIsPlaying(false);
      return;
    }

    const audio = audioRef.current;
    if (!audio || audio.paused) {
      setIsPlaying(false);
      return;
    }

    animateFileVolumeTo(0, 500, () => {
      audio.pause();
      setIsPlaying(false);
    });
  }, [animateFileVolumeTo]);

  const togglePlay = useCallback(async () => {
    if (isPlayingRef.current) {
      pauseWithFadeOut();
    } else {
      await playWithFadeIn();
    }
  }, [pauseWithFadeOut, playWithFadeIn]);

  const applyVolumeToActiveBackend = useCallback(
    (targetVolume: number, durationMs: number) => {
      if (activeBackendRef.current === 'synth') {
        if (isPlayingRef.current) {
          synthRef.current?.setTargetVolume(targetVolume, durationMs);
        }
        return;
      }

      if (audioRef.current && !audioRef.current.paused) {
        animateFileVolumeTo(targetVolume, durationMs);
      }
    },
    [animateFileVolumeTo]
  );

  const toggleMute = useCallback(() => {
    const nextMuted = !isMutedRef.current;
    isMutedRef.current = nextMuted;
    setIsMuted(nextMuted);

    applyVolumeToActiveBackend(nextMuted ? 0 : getEffectiveTargetVolume(), 300);
  }, [applyVolumeToActiveBackend, getEffectiveTargetVolume]);

  const setVolume = useCallback(
    (nextVal: number) => {
      const clamped = Math.max(0, Math.min(1, nextVal));
      volumeRef.current = clamped;
      setVolumeState(clamped);

      if (clamped > 0 && isMutedRef.current) {
        isMutedRef.current = false;
        setIsMuted(false);
      }

      const target = isDuckedRef.current
        ? Math.min(clamped, ANNIVERSARY_CONFIG.music.letterDuckVolume)
        : clamped;

      applyVolumeToActiveBackend(target, 180);
    },
    [applyVolumeToActiveBackend]
  );

  const setDucked = useCallback(
    (ducked: boolean) => {
      if (isDuckedRef.current === ducked) return;
      isDuckedRef.current = ducked;
      setIsDuckedState(ducked);

      if (!isMutedRef.current) {
        const target = ducked
          ? Math.min(volumeRef.current, ANNIVERSARY_CONFIG.music.letterDuckVolume)
          : volumeRef.current;
        applyVolumeToActiveBackend(target, 750);
      }
    },
    [applyVolumeToActiveBackend]
  );

  return {
    isPlaying,
    isMuted,
    volume,
    isDucked,
    isUnavailable,
    sourceMode,
    statusMessage,
    playWithFadeIn,
    pauseWithFadeOut,
    togglePlay,
    toggleMute,
    setVolume,
    setDucked,
  };
}

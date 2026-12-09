import React, { useState } from 'react';
import { Music, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import type { MusicController } from '../hooks/useBackgroundMusic';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';

interface MusicPlayerProps {
  music: MusicController;
}

/**
 * Discreet floating music widget anchored bottom-right with safe-area padding.
 * Shows play/pause, mute/unmute, and expandable volume slider.
 */
export const MusicPlayer: React.FC<MusicPlayerProps> = ({ music }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-2 pb-safe"
      style={{ paddingBottom: 'env(safe-area-inset-bottom)' }}
    >
      {music.statusMessage && (
        <div
          role="status"
          className="glass-ivory rounded-full px-3.5 py-1.5 text-xs text-[#633B48] shadow-md max-w-[260px] text-center"
        >
          {music.statusMessage}
        </div>
      )}

      <div className="glass-ivory rounded-full px-2.5 py-2 flex items-center gap-1.5 shadow-lg">
        <button
          type="button"
          onClick={() => void music.togglePlay()}
          aria-label={music.isPlaying ? 'Pause background music' : 'Play background music'}
          className="w-10 h-10 rounded-full bg-[#B76E79] hover:bg-[#a25a65] text-white flex items-center justify-center transition-colors cursor-pointer shrink-0"
        >
          {music.isPlaying ? (
            <Pause className="w-4 h-4" />
          ) : (
            <Play className="w-4 h-4 ml-0.5" />
          )}
        </button>

        <button
          type="button"
          onClick={() => setExpanded((prev) => !prev)}
          aria-expanded={expanded}
          aria-label="Toggle music controls"
          className="px-2.5 py-1.5 rounded-full hover:bg-[#FADCE5]/50 transition-colors flex items-center gap-2 text-left cursor-pointer"
        >
          <span className="flex items-end gap-[2px] h-3.5 w-4 justify-center" aria-hidden="true">
            {music.isPlaying && !music.isMuted ? (
              <>
                <span
                  className="w-[2.5px] h-full bg-[#B76E79] rounded-full origin-bottom"
                  style={{ animation: 'eqBar 0.8s ease-in-out infinite' }}
                />
                <span
                  className="w-[2.5px] h-full bg-[#B76E79] rounded-full origin-bottom"
                  style={{ animation: 'eqBar 0.65s ease-in-out 0.15s infinite' }}
                />
                <span
                  className="w-[2.5px] h-full bg-[#B76E79] rounded-full origin-bottom"
                  style={{ animation: 'eqBar 0.9s ease-in-out 0.3s infinite' }}
                />
              </>
            ) : (
              <Music className="w-3.5 h-3.5 text-[#B76E79]" />
            )}
          </span>
          <span className="text-xs font-medium text-[#432633] hidden sm:inline">
            {music.sourceMode === 'synth' ? 'Romantic Piano' : ANNIVERSARY_CONFIG.music.title}
          </span>
        </button>

        {expanded && (
          <div className="flex items-center gap-2 pr-2 pl-1 border-l border-[#B76E79]/20">
            <button
              type="button"
              onClick={music.toggleMute}
              aria-label={music.isMuted ? 'Unmute music' : 'Mute music'}
              className="w-8 h-8 rounded-full hover:bg-[#FADCE5]/60 flex items-center justify-center text-[#633B48] transition-colors cursor-pointer"
            >
              {music.isMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4" />}
            </button>
            <label className="sr-only" htmlFor="bg-music-volume">
              Music volume
            </label>
            <input
              id="bg-music-volume"
              type="range"
              min={0}
              max={1}
              step={0.02}
              value={music.isMuted ? 0 : music.volume}
              onChange={(e) => music.setVolume(parseFloat(e.target.value))}
              className="w-20 accent-[#B76E79] cursor-pointer"
            />
          </div>
        )}
      </div>
    </div>
  );
};

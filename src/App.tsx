import { useCallback, useState } from 'react';
import { FloatingPetals } from './components/FloatingPetals';
import { Navigation } from './components/Navigation';
import { MusicPlayer } from './components/MusicPlayer';
import { useBackgroundMusic } from './hooks/useBackgroundMusic';
import { LoadingScreen } from './sections/LoadingScreen';
import { AnniversaryEntrance } from './sections/AnniversaryEntrance';
import { CinematicHero } from './sections/CinematicHero';
import { RelationshipCounter } from './sections/RelationshipCounter';
import { NicknameStory } from './sections/NicknameStory';
import { LoveTimeline } from './sections/LoveTimeline';
import { MemoryGallery } from './sections/MemoryGallery';
import { ReasonsILoveYou } from './sections/ReasonsILoveYou';
import { LoveLetter } from './sections/LoveLetter';
import { SecretGift } from './sections/SecretGift';
import { FireworksCelebration } from './sections/FireworksCelebration';
import { ClosingSection } from './sections/ClosingSection';

export function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [storyOpened, setStoryOpened] = useState(false);
  const [surpriseTriggerCount, setSurpriseTriggerCount] = useState(0);

  const music = useBackgroundMusic();

  const handleLoadingComplete = useCallback(() => {
    setIsLoaded(true);
  }, []);

  const handleStartMusicFromGesture = useCallback(() => {
    void music.playWithFadeIn();
  }, [music]);

  const handleOpenStory = useCallback(
    (_enableMusic: boolean) => {
      setStoryOpened(true);
      window.scrollTo({ top: 0, behavior: 'auto' });
    },
    []
  );

  const handleReplay = useCallback(() => {
    setStoryOpened(false);
    setSurpriseTriggerCount(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const handleLetterReadingChange = useCallback(
    (isReadingInView: boolean) => {
      music.setDucked(isReadingInView);
    },
    [music]
  );

  const handleSurpriseOpened = useCallback(() => {
    setSurpriseTriggerCount((c) => c + 1);
  }, []);

  return (
    <div className="relative min-h-screen bg-[#FFF5F7] text-[#633B48] selection:bg-[#FADCE5] selection:text-[#432633]">
      {/* Global floating rose petals & bokeh */}
      <FloatingPetals />

      {/* Chapter 1: Loading Screen */}
      {!isLoaded && <LoadingScreen onComplete={handleLoadingComplete} />}

      {/* Chapter 2: Sealed Envelope Entrance OR Chapters 3–11 Full Story */}
      {!storyOpened ? (
        <main>
          <AnniversaryEntrance
            onStartMusic={handleStartMusicFromGesture}
            onOpenStory={handleOpenStory}
          />
        </main>
      ) : (
        <>
          <Navigation />
          <main>
            <CinematicHero />
            <RelationshipCounter />
            <NicknameStory />
            <LoveTimeline />
            <MemoryGallery />
            <ReasonsILoveYou />
            <LoveLetter onReadingStateChange={handleLetterReadingChange} />
            <SecretGift onSurpriseOpened={handleSurpriseOpened} />
            <FireworksCelebration surpriseTriggerCount={surpriseTriggerCount} />
          </main>
          <ClosingSection onReplay={handleReplay} />
          <MusicPlayer music={music} />
        </>
      )}
    </div>
  );
}

export default App;

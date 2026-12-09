import React, { useEffect, useState } from 'react';
import { Heart, Menu, X } from 'lucide-react';
import { ANNIVERSARY_CONFIG } from '../config/anniversary';

interface NavChapter {
  id: string;
  label: string;
}

const CHAPTERS: NavChapter[] = [
  { id: 'hero', label: '730 Days' },
  { id: 'counter', label: 'Every Second' },
  { id: 'beginning', label: 'Our Beginning' },
  { id: 'timeline', label: 'Timeline' },
  { id: 'memories', label: 'Memories' },
  { id: 'reasons', label: 'Reasons' },
  { id: 'letter', label: 'Love Letter' },
  { id: 'surprise', label: 'Surprise' },
  { id: 'celebration', label: 'Finale' },
];

export const Navigation: React.FC = () => {
  const [scrollProgress, setScrollProgress] = useState(0);
  const [activeId, setActiveId] = useState('hero');
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      const offset = window.innerHeight * 0.35;
      for (let i = CHAPTERS.length - 1; i >= 0; i--) {
        const el = document.getElementById(CHAPTERS[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= offset) {
            setActiveId(CHAPTERS[i].id);
            break;
          }
        }
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToChapter = (id: string) => {
    setMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* Top scroll progress hairline */}
      <div
        aria-hidden="true"
        className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-[#FADCE5]/40 pointer-events-none"
      >
        <div
          className="h-full bg-gradient-to-r from-[#E8A9BE] via-[#B76E79] to-[#E5C9AA] origin-left transition-transform duration-150 ease-out"
          style={{ transform: `scaleX(${scrollProgress})` }}
        />
      </div>

      {/* Discreet floating header */}
      <header className="fixed top-3 left-0 right-0 z-40 px-3 sm:px-6 pointer-events-none">
        <div className="max-w-5xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollToChapter('hero')}
            className="pointer-events-auto glass-ivory rounded-full px-3.5 py-2 flex items-center gap-2 text-xs sm:text-sm text-[#432633] shadow-sm hover:bg-white/90 transition-colors cursor-pointer"
          >
            <Heart className="w-3.5 h-3.5 text-[#B76E79] fill-[#B76E79]/30" />
            <span className="font-serif-display font-semibold tracking-wide">
              To My <span className="font-myanmar font-normal">{ANNIVERSARY_CONFIG.nickname}</span>
            </span>
          </button>

          {/* Desktop chapter pills */}
          <nav
            aria-label="Story chapters"
            className="pointer-events-auto hidden lg:flex items-center gap-1 glass-ivory rounded-full px-2.5 py-1.5 shadow-sm"
          >
            {CHAPTERS.map((ch) => {
              const isActive = activeId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToChapter(ch.id)}
                  className={`px-3 py-1.5 rounded-full text-xs transition-all cursor-pointer ${
                    isActive
                      ? 'bg-[#B76E79] text-white font-medium shadow-xs'
                      : 'text-[#633B48]/80 hover:text-[#432633] hover:bg-[#FADCE5]/50'
                  }`}
                >
                  {ch.label}
                </button>
              );
            })}
          </nav>

          {/* Mobile/tablet menu toggle */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-label={menuOpen ? 'Close chapter menu' : 'Open chapter menu'}
            className="pointer-events-auto lg:hidden glass-ivory w-11 h-11 rounded-full flex items-center justify-center text-[#432633] shadow-sm cursor-pointer"
          >
            {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Mobile dropdown drawer */}
        {menuOpen && (
          <nav
            aria-label="Mobile story chapters"
            className="pointer-events-auto lg:hidden mt-2 ml-auto max-w-xs glass-ivory rounded-3xl p-3 shadow-xl flex flex-col gap-1"
          >
            {CHAPTERS.map((ch) => {
              const isActive = activeId === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => scrollToChapter(ch.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-2xl text-sm transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#B76E79] text-white font-medium'
                      : 'text-[#633B48] hover:bg-[#FADCE5]/50'
                  }`}
                >
                  {ch.label}
                </button>
              );
            })}
          </nav>
        )}
      </header>
    </>
  );
};

/**
 * Main Application Component
 * Multi-page greeting card with swipe navigation and dynamic theming
 */

import { useState, useMemo, useEffect, useRef, lazy, Suspense } from 'react';
import { AnimatePresence } from 'framer-motion';

// Analytics
import { useVisitorTracking } from './hooks/useVisitorTracking';

// Styles
import './styles/animations.css';

// Translations
import { translations, type Lang } from './translations/translations';

// Config
import type { Horizon } from './config';

// Effects
import Snowfall from './components/effects/Snowfall';

// Layout
import TopBar from './components/layout/TopBar';
import BottomNav from './components/layout/BottomNav';
import PageWrap from './components/layout/PageWrap';

import Home from './components/pages/Home';

// Pages (lazy loaded for better performance)
const Lighthouse = lazy(() => import('./components/pages/Lighthouse'));
const Letter = lazy(() => import('./components/pages/Letter'));
const History = lazy(() => import('./components/pages/History'));
const Schedule = lazy(() => import('./components/pages/Schedule'));

export const PAGES = ["home", "lighthouse", "letter", "history", "schedule"] as const;
export type Page = typeof PAGES[number];

export default function CamilaPostcardV5() {
  // Visitor analytics - runs once per session
  useVisitorTracking();

  const [lang, setLang] = useState<Lang>((localStorage.getItem('lang') as Lang) ?? 'ru');
  const [horizon, setHorizon] = useState<Horizon>("night");
  const [page, setPage] = useState<Page>("home");
  const directionRef = useRef(1);

  const t = useMemo(() => translations[lang], [lang]);

  // Sync language to localStorage
  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const navigateTo = (newPage: Page) => {
    const currentIdx = PAGES.indexOf(page);
    const newIdx = PAGES.indexOf(newPage);
    directionRef.current = newIdx > currentIdx ? 1 : -1;
    setPage(newPage);
  };

  const handleSwipe = (dir: 'left' | 'right') => {
    const currentIdx = PAGES.indexOf(page);
    if (dir === 'left' && currentIdx < PAGES.length - 1) {
      navigateTo(PAGES[currentIdx + 1]);
    } else if (dir === 'right' && currentIdx > 0) {
      navigateTo(PAGES[currentIdx - 1]);
    }
  };

  const renderPage = () => {
    const props = { direction: directionRef.current, onSwipe: handleSwipe };

    switch (page) {
      case "home":
        return (
          <PageWrap key="home" {...props}>
            <Home t={t} onStart={() => navigateTo("lighthouse")} />
          </PageWrap>
        );
      case "lighthouse":
        return (
          <PageWrap key="lighthouse" {...props}>
            <Lighthouse t={t} horizon={horizon} setHorizon={setHorizon} />
          </PageWrap>
        );
      case "letter":
        return (
          <PageWrap key="letter" {...props}>
            <Letter t={t} />
          </PageWrap>
        );
      case "history":
        return (
          <PageWrap key="history" {...props}>
            <History t={t} lang={lang} />
          </PageWrap>
        );
      case "schedule":
        return (
          <PageWrap key="schedule" {...props}>
            <Schedule t={t} />
          </PageWrap>
        );
    }
  };

  return (
    <div className="winter" data-horizon={horizon}>
      <TopBar
        title={t.topbarTitle}
        lang={lang}
        onToggleLang={() => setLang((l) => (l === "es" ? "ru" : "es"))}
        ariaLabel={lang === "es" ? t.a11y.switchToRU : t.a11y.switchToES}
      />

      <div className="min-h-dvh w-full flex flex-col items-center relative overflow-x-hidden">
        {/* Skip to content link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded-lg focus:shadow-lg"
        >
          Skip to content
        </a>

        <div className="winter-sky" aria-hidden="true" />
        <Snowfall />

        <main id="main-content" className="relative z-[2] w-full max-w-md flex-1 px-4 pt-[calc(80px+env(safe-area-inset-top,0px))] pb-[calc(100px+env(safe-area-inset-bottom,0))]">
          <Suspense fallback={
            <div className="flex items-center justify-center h-40">
              <div className="animate-pulse text-[var(--ink)]/60">✨</div>
            </div>
          }>
            <AnimatePresence mode="wait" initial={false}>
              {renderPage()}
            </AnimatePresence>
          </Suspense>
        </main>
      </div>

      <BottomNav t={t} page={page} onNavigate={navigateTo} />
    </div>
  );
}


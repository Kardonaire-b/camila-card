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

import { firstPage } from './storybook/chapters';
import { leaveForestFullscreen } from './storybook/fullscreen';
import Home from './components/pages/Home';

// Pages (lazy loaded for better performance)
const Forest = lazy(() => import('./storybook/Forest'));
const Lighthouse = lazy(() => import('./components/pages/Lighthouse'));
const Tale = lazy(() => import('./components/pages/Tale'));
const TaleReader = lazy(() => import('./storybook/TaleReader'));
const History = lazy(() => import('./components/pages/History'));
const Schedule = lazy(() => import('./components/pages/Schedule'));

export const PAGES = ["home", "lighthouse", "tale", "history", "schedule"] as const;
export type Page = typeof PAGES[number];

function isStoryOpen() {
  return firstPage(window.location.hash) >= 0;
}

function isTaleCard() {
  return location.hash === '#tale' || location.hash === '#letter';
}

function exitForest() {
  window.location.replace('#tale');
}

export default function App() {
  const [forest, setForest] = useState(isStoryOpen);
  useVisitorTracking(!forest && location.protocol !== 'file:');
  const [reading, setReading] = useState(false);
  const [horizon, setHorizon] = useState<Horizon>("night");
  const directionRef = useRef(1);
  const [page, setPage] = useState<Page>(() => isTaleCard() || forest ? 'tale' : 'home');
  const [lang, setLang] = useState<Lang>(() => localStorage.getItem('lang') === 'es' ? 'es' : 'ru');

  useEffect(() => {
    const sync = () => {
      if (isTaleCard()) setPage('tale');
      setReading(false);
      setForest(isStoryOpen());
    };
    window.addEventListener('hashchange', sync);
    return () => window.removeEventListener('hashchange', sync);
  }, []);

  useEffect(() => {
    if (!forest) leaveForestFullscreen();
  }, [forest]);

  useEffect(() => {
    localStorage.setItem('lang', lang);
    document.documentElement.lang = lang;
  }, [lang]);

  const t = useMemo(() => translations[lang], [lang]);

  useEffect(() => {
    document.title = forest || page === 'tale' ? t.taleTitle : t.topbarTitle;
  }, [forest, page, t]);

  const navigateTo = (newPage: Page) => {
    if (newPage === 'tale') {
      history.replaceState(history.state, '', '#tale');
    } else if (isTaleCard()) {
      history.replaceState(history.state, '', location.pathname + location.search);
    }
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

  const toggleLang = () => setLang(l => l === 'es' ? 'ru' : 'es');
  const openReader = () => {
    leaveForestFullscreen();
    setReading(true);
  };
  const reader = reading && (
    <Suspense fallback={null}>
      <TaleReader fromEnding={forest} lang={lang} onToggleLang={toggleLang} onClose={() => setReading(false)} />
    </Suspense>
  );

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
      case "tale":
        return (
          <PageWrap key="tale" {...props}>
            <Tale t={t} onRead={openReader} />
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

  if (forest) {
    return (
      <Suspense fallback={<div className="min-h-dvh bg-slate-950" />}>
        <Forest lang={lang} onExit={exitForest} onRead={openReader} />
        {reader}
      </Suspense>
    );
  }

  return (
    <div className="winter" data-horizon={horizon}>
      <TopBar
        title={t.topbarTitle}
        lang={lang}
        onToggleLang={toggleLang}
        ariaLabel={lang === "es" ? t.a11y.switchToRU : t.a11y.switchToES}
      />

      <div className="min-h-dvh w-full flex flex-col items-center relative overflow-x-hidden">
        {/* Skip link for keyboard navigation */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded-lg focus:shadow-lg"
        >
          {t.a11y.skip}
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
      {reader}
    </div>
  );
}

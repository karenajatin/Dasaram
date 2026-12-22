import { Suspense, lazy, useEffect, useState } from 'react';
import { CursorLightShade } from './components/CursorLightShade';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BusinessInquiryForm } from './components/BusinessInquiryForm';
import { Footer } from './components/Footer';
import { ErrorBoundary } from './components/ErrorBoundary';
import {
  AMBIENCE_MODES,
  MAISON_ARTWORK,
  type AmbienceMode,
} from './data/studioData';
import type { LegalPageId } from './data/sitePolicies';

const LegalInfoModal = lazy(() =>
  import('./components/LegalInfoModal').then((m) => ({ default: m.LegalInfoModal })),
);

function AppShell() {
  // Default to the 2nd glow mode (Royal Sapphire)
  const [ambience, setAmbience] = useState<AmbienceMode>('sapphire');
  const [legalPage, setLegalPage] = useState<LegalPageId | null>(null);

  useEffect(() => {
    const currentUrl = window.location.origin + window.location.pathname;

    let canonical = document.querySelector<HTMLLinkElement>('link[rel="canonical"]');
    if (!canonical) {
      canonical = document.createElement('link');
      canonical.rel = 'canonical';
      document.head.appendChild(canonical);
    }
    canonical.href = currentUrl;

    let ogUrl = document.querySelector<HTMLMetaElement>('meta[property="og:url"]');
    if (!ogUrl) {
      ogUrl = document.createElement('meta');
      ogUrl.setAttribute('property', 'og:url');
      document.head.appendChild(ogUrl);
    }
    ogUrl.content = currentUrl;

    // Defer Firebase visitor tracking until after paint / browser idle so LCP stays ultra-fast
    let cancelled = false;
    const trackVisit = () => {
      if (cancelled) return;
      void import('./firebase')
        .then((mod) => mod.recordSiteVisit())
        .catch(() => {
          // Non-critical analytics
        });
    };

    const timer = window.setTimeout(() => {
      if ('requestIdleCallback' in window) {
        (window as Window & { requestIdleCallback: (cb: () => void) => void }).requestIdleCallback(
          trackVisit,
        );
      } else {
        trackVisit();
      }
    }, 1200);

    return () => {
      cancelled = true;
      window.clearTimeout(timer);
    };
  }, []);

  const handleCycleAmbience = () => {
    setAmbience((prev) => {
      const idx = AMBIENCE_MODES.findIndex((mode) => mode.id === prev);
      return AMBIENCE_MODES[(idx + 1) % AMBIENCE_MODES.length].id;
    });
  };

  const handleJumpToForm = () => {
    setLegalPage(null);
    window.requestAnimationFrame(() => {
      const el = document.getElementById('inquiry-form');
      el?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  };

  return (
    <div className="relative isolate flex min-h-screen flex-col bg-[#05060C] text-[#F1F5FA]">
      {/* Lightweight Preloaded Architectural Vault Background (WebP 16 KB mobile / 36 KB desktop) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <picture>
          <source
            type="image/webp"
            srcSet={`${MAISON_ARTWORK.heroMobileUrl} 800w, ${MAISON_ARTWORK.heroUrl} 1376w`}
            sizes="100vw"
          />
          <img
            src={MAISON_ARTWORK.heroFallbackUrl}
            alt={MAISON_ARTWORK.heroAlt}
            width={1376}
            height={768}
            loading="eager"
            decoding="async"
            fetchPriority="high"
            className="h-full w-full scale-[1.02] object-cover object-center opacity-55"
          />
        </picture>
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 80% 74% at 50% 42%, rgba(7, 10, 22, 0.56) 0%, rgba(5, 6, 12, 0.84) 68%, rgba(5, 6, 12, 0.96) 100%)',
          }}
        />
      </div>

      {/* Background Cursor Glow */}
      <CursorLightShade ambience={ambience} />

      <Navbar
        onCycleAmbience={handleCycleAmbience}
        onOpenLegalPage={setLegalPage}
      />

      <main className="relative z-10 flex-1">
        <HeroSection ambience={ambience} />
        <BusinessInquiryForm onOpenLegalPage={setLegalPage} />
      </main>

      <Footer onOpenLegalPage={setLegalPage} />

      {legalPage && (
        <Suspense fallback={null}>
          <LegalInfoModal
            activePage={legalPage}
            onSelectPage={setLegalPage}
            onClose={() => setLegalPage(null)}
            onJumpToForm={handleJumpToForm}
          />
        </Suspense>
      )}
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <AppShell />
    </ErrorBoundary>
  );
}

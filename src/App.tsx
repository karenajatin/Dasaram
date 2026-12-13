import { useEffect, useState } from 'react';
import { CursorLightShade } from './components/CursorLightShade';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BusinessInquiryForm } from './components/BusinessInquiryForm';
import { LegalInfoModal } from './components/LegalInfoModal';
import { Footer } from './components/Footer';
import { ResilientImage } from './components/ResilientImage';
import { ErrorBoundary } from './components/ErrorBoundary';
import { recordSiteVisit } from './firebase';
import {
  AMBIENCE_MODES,
  BRAND_NAME,
  MAISON_ARTWORK,
  type AmbienceMode,
} from './data/studioData';
import type { LegalPageId } from './data/sitePolicies';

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

    // Silently record one anonymized visit per session for the owner's analytics panel
    void recordSiteVisit();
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
      {/* Restored Architectural Vault Background (Fixed cleanly behind everything) */}
      <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-0 overflow-hidden">
        <ResilientImage
          src={MAISON_ARTWORK.heroUrl}
          alt={MAISON_ARTWORK.heroAlt}
          fallbackTitle={BRAND_NAME}
          className="h-full w-full scale-[1.02] object-cover object-center opacity-55"
        />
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

      <LegalInfoModal
        activePage={legalPage}
        onSelectPage={setLegalPage}
        onClose={() => setLegalPage(null)}
        onJumpToForm={handleJumpToForm}
      />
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

import { useEffect, useState } from 'react';
import { CursorLightShade } from './components/CursorLightShade';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { Footer } from './components/Footer';
import { AMBIENCE_MODES, type AmbienceMode } from './data/studioData';

export default function App() {
  const [ambience, setAmbience] = useState<AmbienceMode>('imperial');

  // Set canonical and OpenGraph URL dynamically for search indexing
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
  }, []);

  const handleCycleAmbience = () => {
    setAmbience((prev) => {
      const idx = AMBIENCE_MODES.findIndex((mode) => mode.id === prev);
      return AMBIENCE_MODES[(idx + 1) % AMBIENCE_MODES.length].id;
    });
  };

  return (
    <div className="relative flex min-h-screen flex-col bg-[#070913] text-[#F1F5FA]">
      <CursorLightShade ambience={ambience} />
      <Navbar onCycleAmbience={handleCycleAmbience} />

      <main className="relative z-10 flex-1">
        <HeroSection ambience={ambience} />
      </main>

      <Footer />
    </div>
  );
}

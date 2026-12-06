/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { CollectionPiece } from './data/dasaramData';
import { CoutureMonolithScene } from './components/CoutureMonolithScene';
import { CollectionsSection } from './components/CollectionsSection';
import { AtelierSection } from './components/AtelierSection';
import { MembershipSection } from './components/MembershipSection';
import { ContactFooterSection } from './components/ContactFooterSection';
import { PieceDrawer } from './components/PieceDrawer';
import { LanguageSwitcher } from './components/LanguageSwitcher';
import { FloatingContactDock } from './components/FloatingContactDock';
import { FloatingSocialDock } from './components/FloatingSocialDock';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

function DasaramShell() {
  const { t } = useLanguage();
  const [uploadedPieces, setUploadedPieces] = useState<CollectionPiece[]>([]);
  const [activePiece, setActivePiece] = useState<CollectionPiece | null>(null);
  const [membershipNote, setMembershipNote] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navLinks = [
    { label: t.nav.collections, href: '#collections' },
    { label: t.nav.atelier, href: '#atelier' },
    { label: t.nav.membership, href: '#membership' },
    { label: t.nav.contact, href: '#contact' },
  ];

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleRequestFitting = (piece: CollectionPiece) => {
    const localized = t.pieceTranslations[piece.id];
    const displayName = localized?.name ?? piece.name;
    setMembershipNote(
      `${t.drawer.fittingInquiryPrefix} ${piece.edition} — ${displayName} (${piece.price}).`
    );
    setActivePiece(null);
    window.setTimeout(() => {
      document
        .getElementById('membership-application')
        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 60);
  };

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-[#edeae4]">
      {/* Solid Obsidian Top Bar with Brand, Navigation, Language Switcher, and Request Access */}
      <header className="luxury-header-bar top-0 inset-x-0 z-40">
        <div className="max-w-[1320px] mx-auto h-16 md:h-20 px-6 md:px-12 flex items-center justify-between gap-6">
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#hero"
            className="font-serif text-2xl md:text-[27px] tracking-[0.06em] text-[#edeae4] hover:text-[#e2caa0] transition-colors whitespace-nowrap shrink-0"
          >
            {t.brandName}
          </a>

          {/* Zone 2: Concise Single-Line Navigation Links */}
          <nav
            aria-label="Primary navigation"
            className="hidden md:flex items-center gap-8 text-[13px]"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="luxury-nav-link"
              >
                {link.label}
              </a>
            ))}
          </nav>

          {/* Zone 3: Language Switcher + Primary Action (+ mobile menu icon on small screens) */}
          <div className="flex items-center gap-2.5 sm:gap-3 shrink-0">
            <LanguageSwitcher />

            <button
              type="button"
              onClick={() => scrollToSection('membership-application')}
              className="btn-luxury-secondary hidden sm:inline-flex px-5 py-2.5 text-xs"
            >
              {t.nav.requestAccess}
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileMenuOpen}
              className="btn-luxury-icon md:hidden p-2.5"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden bg-[#0c0c0e] luxury-rule-top px-6 py-5 flex flex-col gap-1 text-sm text-[#c7c2b8]"
          >
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3 luxury-rule-bottom last:bg-none hover:text-[#e2caa0] transition-colors"
              >
                {link.label}
              </a>
            ))}
            <button
              type="button"
              onClick={() => scrollToSection('membership-application')}
              className="btn-luxury-secondary mt-3 w-full py-2.5 text-xs"
            >
              {t.nav.requestAccess}
            </button>
          </nav>
        )}
      </header>

      <main>
        {/* 1. Full-Bleed Hero with Interactive Three.js Couture Monolith */}
        <CoutureMonolithScene
          onEnterHouse={() => scrollToSection('collections')}
          onRequestAccess={() => scrollToSection('membership-application')}
        />

        {/* 2. Asymmetric Collections Grid + Multi-Photo Outfit Curator */}
        <CollectionsSection
          uploadedPieces={uploadedPieces}
          onAddUploadedPieces={(newPieces) =>
            setUploadedPieces((prev) => [...newPieces, ...prev])
          }
          onClearUploadedPieces={() => setUploadedPieces([])}
          onSelectPiece={setActivePiece}
        />

        {/* 3. Atelier / Our Story & Royal Couture Showcase */}
        <AtelierSection />

        {/* 4. VIP Membership (Member / Inner Circle), Apply Form & Patron Quotes */}
        <MembershipSection preselectedNote={membershipNote} />

        {/* 5. Contact Salons, Newsletter Dispatch & Minimal Footer with Showcase Disclaimer */}
        <ContactFooterSection uploadedPieces={uploadedPieces} />
      </main>

      {/* Fixed Bottom-Left Social Media Dock (Instagram · Facebook · YouTube · X · LinkedIn) */}
      <FloatingSocialDock />

      {/* Fixed Bottom-Right Quick Contact Dock (WhatsApp · Call · Email) */}
      <FloatingContactDock />

      {/* Slide-Over Piece Dossier Drawer */}
      <PieceDrawer
        piece={activePiece}
        onClose={() => setActivePiece(null)}
        onRequestFitting={handleRequestFitting}
      />
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <DasaramShell />
    </LanguageProvider>
  );
}

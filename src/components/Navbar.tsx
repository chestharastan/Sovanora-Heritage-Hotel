import React, { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { BRAND_INFO } from '../data/hotelData';

const NAV_LINKS = [
  { label: 'Discover', href: '#story' },
  { label: 'The Hotel', href: '#explore-3d' },
  { label: 'Accommodation', href: '#stay' },
  { label: 'Experiences', href: '#experiences' },
];

export const Navbar: React.FC = () => {
  const [overHero, setOverHero] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('hero-section');
      if (heroEl) {
        const rect = heroEl.getBoundingClientRect();
        // Stay in hero overlay styling while hero occupies the top bar
        setOverHero(rect.bottom > 84);
      } else {
        setOverHero(window.scrollY < window.innerHeight * 0.8);
      }
    };

    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
    };
  }, []);

  const handleLinkClick = () => {
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ${
        overHero
          ? 'bg-gradient-to-b from-[#101512]/55 via-[#101512]/25 to-transparent py-5 text-[#FAF8F4]'
          : 'bg-[#FAF8F4]/92 backdrop-blur-md border-b border-[#101512]/10 py-3.5 text-[#101512] shadow-[0_1px_16px_rgba(16,21,18,0.04)]'
      }`}
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12 flex items-center justify-between">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#hero-section"
          className="group flex items-center gap-3 focus:outline-none"
          aria-label="Sovanora Heritage Hotel Home"
        >
          <span className="font-serif-editorial text-xl md:text-2xl tracking-[0.26em] uppercase font-medium">
            {BRAND_INFO.shortName}
          </span>
        </a>

        {/* Zone 2: Minimal Center Navigation */}
        <nav aria-label="Primary Navigation" className="hidden md:flex items-center gap-10">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className={`relative text-[11px] uppercase tracking-[0.22em] font-medium transition-colors duration-300 after:content-[''] after:absolute after:left-0 after:-bottom-1.5 after:h-px after:w-0 after:transition-all after:duration-300 hover:after:w-full ${
                overHero
                  ? 'text-[#FAF8F4]/90 hover:text-white after:bg-[#D8CCB7]'
                  : 'text-[#101512]/70 hover:text-[#142D26] after:bg-[#142D26]'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-4">
          <a
            href="#reservation"
            className={`hidden sm:inline-flex items-center justify-center px-6 py-2.5 text-[11px] uppercase tracking-[0.22em] font-medium transition-all duration-300 border ${
              overHero
                ? 'bg-[#FAF8F4]/95 text-[#101512] border-[#FAF8F4] hover:bg-[#B69A69] hover:border-[#B69A69] hover:text-white'
                : 'bg-[#142D26] text-[#FAF8F4] border-[#142D26] hover:bg-[#101512] hover:border-[#101512]'
            }`}
          >
            Reserve
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`md:hidden p-2 border transition-colors ${
              overHero
                ? 'border-[#FAF8F4]/35 text-[#FAF8F4] hover:bg-[#FAF8F4]/10'
                : 'border-[#101512]/15 text-[#101512] hover:bg-[#101512]/5'
            }`}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-[#FAF8F4] text-[#101512] border-b border-[#101512]/10 px-6 pt-6 pb-8 shadow-xl">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={handleLinkClick}
                className="flex items-baseline justify-between border-b border-[#101512]/8 pb-3 text-lg font-serif-editorial tracking-wide text-[#101512] hover:text-[#142D26]"
              >
                <span>{link.label}</span>
                <span className="font-mono-tabular text-[11px] text-[#B69A69]">
                  0{idx + 1}
                </span>
              </a>
            ))}
            <a
              href="#reservation"
              onClick={handleLinkClick}
              className="mt-2 inline-flex items-center justify-center w-full py-3.5 bg-[#142D26] text-[#FAF8F4] text-xs uppercase tracking-[0.22em] font-medium"
            >
              Reserve Your Stay
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

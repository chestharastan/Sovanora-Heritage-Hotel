import React, { useEffect, useState } from 'react';
import { Menu, Phone, X } from 'lucide-react';
import { BRAND_INFO } from '../data/hotelData';
import { useBooking } from '../context/BookingContext';
import { PAGE_SECTIONS, useSectionSpy } from '../utils/useSectionSpy';

const NAV_LINKS = [
  { label: 'About', href: '#story' },
  { label: 'Rooms', href: '#stay' },
  { label: 'Hotel map', href: '#explore-3d' },
  { label: 'Things to do', href: '#experiences' },
  { label: 'Dining', href: '#dining' },
  { label: 'Photos', href: '#gallery' },
];

export const Navbar: React.FC = () => {
  const { goToBooking } = useBooking();
  const activeSection = useSectionSpy();
  const activeHref = activeSection >= 0 ? `#${PAGE_SECTIONS[activeSection].id}` : null;
  const [overHero, setOverHero] = useState(true);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      const heroEl = document.getElementById('hero-section');
      if (heroEl) {
        setOverHero(heroEl.getBoundingClientRect().bottom > 84);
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

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const light = overHero && !mobileOpen;

  const handleBook = () => {
    setMobileOpen(false);
    goToBooking();
  };

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-300 ${
        light
          ? 'bg-gradient-to-b from-night/50 to-transparent text-paper'
          : 'bg-paper/95 backdrop-blur-md border-b border-teak/10 text-teak'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-12 h-16 md:h-[72px] flex items-center justify-between gap-6">
        <a
          href="#hero-section"
          className="font-display text-xl md:text-2xl tracking-[0.22em] uppercase"
          aria-label={`${BRAND_INFO.fullName}, back to top`}
        >
          {BRAND_INFO.shortName}
        </a>

        <nav aria-label="Main" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              aria-current={link.href === activeHref ? 'true' : undefined}
              className={`nav-link text-[0.95rem] transition-colors ${
                light
                  ? 'text-paper/90 hover:text-paper'
                  : link.href === activeHref
                    ? 'text-jade'
                    : 'text-teak/80 hover:text-jade'
              }`}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={handleBook}
            className={`hidden sm:inline-flex items-center justify-center rounded-full px-5 py-2.5 text-[0.95rem] font-medium transition-colors ${
              light
                ? 'bg-paper text-jade hover:bg-celadon'
                : 'bg-jade text-paper hover:bg-jade-dark'
            }`}
          >
            Book a room
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            className={`lg:hidden inline-flex items-center gap-2 rounded-full px-3.5 py-2 text-[0.95rem] border transition-colors ${
              light ? 'border-paper/40 hover:bg-paper/10' : 'border-teak/20 hover:bg-teak/5'
            }`}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            aria-controls="mobile-menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span className="hidden sm:inline">Menu</span>
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div id="mobile-menu" className="lg:hidden bg-paper border-b border-teak/10 shadow-xl">
          <nav aria-label="Mobile" className="max-w-[1280px] mx-auto px-5 md:px-12 pt-2 pb-6">
            <ul className="divide-y divide-teak/10">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setMobileOpen(false)}
                    className="block py-3.5 font-display text-2xl text-teak hover:text-jade"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
            <button type="button" onClick={handleBook} className="btn-primary w-full mt-5 py-3.5">
              Book a room
            </button>
            <a
              href={`tel:${BRAND_INFO.phone.replace(/\s/g, '')}`}
              className="mt-3 flex items-center justify-center gap-2 py-2 text-teak/80"
            >
              <Phone className="w-4 h-4" aria-hidden="true" />
              Or call us on {BRAND_INFO.phone}
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

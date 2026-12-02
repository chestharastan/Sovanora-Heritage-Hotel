import React from 'react';
import { Mail, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/hotelData';

const LINKS = [
  { label: 'About', href: '#story' },
  { label: 'Rooms and villas', href: '#stay' },
  { label: 'Hotel map', href: '#explore-3d' },
  { label: 'Things to do', href: '#experiences' },
  { label: 'Dining', href: '#dining' },
  { label: 'Photos', href: '#gallery' },
  { label: 'Book your stay', href: '#reservation' },
];

export const Footer: React.FC = () => {
  const tel = BRAND_INFO.phone.replace(/\s/g, '');

  return (
    <footer className="bg-paddy-deep text-paper/80 pt-16 md:pt-20 pb-28 sm:pb-12 overflow-hidden">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-paper/15">
          <div className="md:col-span-5">
            <a
              href="#hero-section"
              className="font-display text-2xl tracking-[0.22em] uppercase text-paper"
            >
              {BRAND_INFO.shortName}
            </a>
            <p className="mt-4 font-display text-2xl text-paper/90 leading-snug max-w-sm">
              Discover the beauty of stillness.
            </p>
          </div>

          <div className="md:col-span-4">
            <h2 className="font-sans font-medium text-paper text-base">Contact us</h2>
            <ul className="mt-4 space-y-3">
              <li className="flex items-start gap-3">
                <MapPin className="w-4 h-4 mt-1 shrink-0 text-silk" aria-hidden="true" />
                <span>
                  <span className="block text-paper">Booking office</span>
                  {BRAND_INFO.bookingOffice}
                </span>
              </li>
              <li className="flex items-start gap-3">
                <Phone className="w-4 h-4 mt-1 shrink-0 text-silk" aria-hidden="true" />
                <a href={`tel:${tel}`} className="hover:text-paper underline-offset-4 hover:underline">
                  {BRAND_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Mail className="w-4 h-4 mt-1 shrink-0 text-silk" aria-hidden="true" />
                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="hover:text-paper underline-offset-4 hover:underline break-all"
                >
                  {BRAND_INFO.email}
                </a>
              </li>
            </ul>
          </div>

          <nav className="md:col-span-3" aria-label="Footer">
            <h2 className="font-sans font-medium text-paper text-base">Explore</h2>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="hover:text-paper underline-offset-4 hover:underline">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* The page's one type moment: the name, set across the full width */}
        <p
          aria-hidden="true"
          className="mt-10 font-display text-paper leading-[0.8] tracking-[0.06em] whitespace-nowrap select-none text-[clamp(3rem,calc((100vw_-_6rem)/5.05),14.6rem)]"
        >
          SOVANORA
        </p>

        <div className="pt-8 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-paper/55">
          <p>
            © {new Date().getFullYear()} {BRAND_INFO.fullName}
          </p>
          <p>A fictional hotel, made as a design portfolio piece.</p>
        </div>
      </div>
    </footer>
  );
};

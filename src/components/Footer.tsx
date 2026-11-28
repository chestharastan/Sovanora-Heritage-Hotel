import React from 'react';
import { BRAND_INFO } from '../data/hotelData';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-[#101512] text-[#F4F0E8] pt-20 pb-12 border-t border-[#FAF8F4]/10">
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-16 border-b border-[#FAF8F4]/12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <a
              href="#hero-section"
              className="font-serif-editorial text-2xl md:text-3xl tracking-[0.26em] uppercase text-[#FAF8F4]"
            >
              {BRAND_INFO.shortName}
            </a>
            <p className="mt-3 font-serif-editorial italic text-xl text-[#D8CCB7]">
              {BRAND_INFO.tagline}
            </p>
            <p className="mt-4 text-xs text-[#F4F0E8]/60 leading-relaxed max-w-sm">
              {BRAND_INFO.fullName} — an intimate Cambodian sanctuary dedicated to classical
              Khmer craft, tranquil water courts, and unhurried stillness.
            </p>
          </div>

          {/* Navigation Column */}
          <div className="md:col-span-3">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.24em] text-[#B69A69] mb-4">
              Explore
            </p>
            <ul className="space-y-2.5 text-sm text-[#F4F0E8]/75">
              <li>
                <a href="#explore-3d" className="hover:text-[#FAF8F4] transition-colors">
                  Sanctuary Estate Map
                </a>
              </li>
              <li>
                <a href="#story" className="hover:text-[#FAF8F4] transition-colors">
                  Our Heritage Story
                </a>
              </li>
              <li>
                <a href="#stay" className="hover:text-[#FAF8F4] transition-colors">
                  Rooms & Pool Villas
                </a>
              </li>
              <li>
                <a href="#experiences" className="hover:text-[#FAF8F4] transition-colors">
                  Battambang Experiences
                </a>
              </li>
              <li>
                <a href="#dining" className="hover:text-[#FAF8F4] transition-colors">
                  Lotus & Ember Dining
                </a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-[#FAF8F4] transition-colors">
                  Photographic Gallery
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="md:col-span-4">
            <p className="font-mono-tabular text-[10px] uppercase tracking-[0.24em] text-[#B69A69] mb-4">
              Sanctuary Concierge
            </p>
            <address className="not-italic space-y-2.5 text-sm text-[#F4F0E8]/75">
              <p>{BRAND_INFO.address}</p>
              <p className="font-mono-tabular text-xs text-[#D8CCB7]">
                {BRAND_INFO.coordinates}
              </p>
              <p className="pt-2">{BRAND_INFO.phone}</p>
              <p>{BRAND_INFO.email}</p>
            </address>

            <div className="mt-6 flex items-center gap-6 text-[11px] uppercase tracking-[0.2em] text-[#F4F0E8]/55">
              <a href="#gallery" className="hover:text-[#FAF8F4] transition-colors">
                Instagram
              </a>
              <a href="#story" className="hover:text-[#FAF8F4] transition-colors">
                Journal
              </a>
              <a href="#reservation" className="hover:text-[#FAF8F4] transition-colors">
                Reservations
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Discreet Portfolio Demonstration Notice */}
        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-[11px] text-[#F4F0E8]/45">
          <p>© {new Date().getFullYear()} {BRAND_INFO.fullName}. All rights reserved.</p>
          <p>
            Sovanora Heritage Hotel & Resort is a fictional hospitality concept created for
            architectural and interactive portfolio demonstration.
          </p>
        </div>
      </div>
    </footer>
  );
};

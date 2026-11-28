import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Utensils, X } from 'lucide-react';
import { DINING_COURSES, IMAGES } from '../data/hotelData';

export const DiningSection: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section
      id="dining"
      className="relative bg-[#FAF8F4] text-[#101512] py-24 md:py-36 border-b border-[#101512]/8"
      aria-labelledby="dining-heading"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Editorial Overview */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5"
          >
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#B69A69] mb-4">
              06 · Dining · Lotus & Ember
            </p>

            <h2
              id="dining-heading"
              className="font-serif-editorial text-4xl sm:text-5xl lg:text-[3.6rem] leading-[1.04] font-normal tracking-[-0.015em] text-[#101512] text-balance"
            >
              A Taste of Cambodia, Reimagined.
            </h2>

            <p className="mt-6 text-sm md:text-[15px] text-[#101512]/72 leading-[1.8]">
              Beneath our open-air poolside sala, Lotus & Ember honors Battambang’s seasonal
              harvests — heirloom rice, wild lotus stems, river herbs, and Kampot pepper — refined
              over fragrant tamarind-wood embers.
            </p>

            {/* Unboxed Hours & Highlights */}
            <div className="mt-8 pt-6 border-t border-[#101512]/12 space-y-3 text-xs uppercase tracking-[0.18em] text-[#101512]/65">
              <div className="flex items-center justify-between">
                <span>Morning Harvest Breakfast</span>
                <span className="font-mono-tabular text-[#101512]">06:30 — 10:30</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Poolside Tea & Botanicals</span>
                <span className="font-mono-tabular text-[#101512]">14:00 — 17:00</span>
              </div>
              <div className="flex items-center justify-between">
                <span>Evening Hearth Tasting</span>
                <span className="font-mono-tabular text-[#101512]">18:30 — 22:00</span>
              </div>
            </div>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                className="group inline-flex items-center gap-2.5 bg-[#142D26] text-[#FAF8F4] px-7 py-3.5 text-[11px] uppercase tracking-[0.22em] font-medium hover:bg-[#101512] transition-colors"
              >
                <Utensils className="w-3.5 h-3.5" />
                <span>{menuOpen ? 'Hide Tasting Menu' : 'View Dining Experience'}</span>
              </button>

              <a
                href="#reservation"
                className="inline-flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-[#142D26] hover:text-[#101512] font-medium py-2"
              >
                <span>Reserve a Table</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Right Large Cinema Dining Photography */}
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="overflow-hidden bg-[#E5DDD0] group">
              <div className="aspect-[16/10] w-full overflow-hidden">
                <img
                  src={IMAGES.lotusDining}
                  alt="Lotus & Ember open-air poolside dining pavilion at Sovanora Heritage Hotel"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#101512]/55">
              <span>Lotus & Ember Open-Air Poolside Sala</span>
              <span>Seasonal Khmer Hearth · 28 Seats</span>
            </div>
          </motion.div>
        </div>

        {/* Expandable Evening Tasting Menu Folio */}
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="mt-14 bg-[#F4F0E8] border border-[#101512]/12 p-8 sm:p-12"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#101512]/12 mb-8">
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.24em] text-[#B69A69] mb-1.5">
                  Seasonal Tasting Folio · Evening Service
                </p>
                <h3 className="font-serif-editorial text-3xl text-[#101512]">
                  Four Movements of Battambang
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setMenuOpen(false)}
                className="p-2 text-[#101512]/60 hover:text-[#101512] border border-[#101512]/12"
                aria-label="Close tasting menu"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
              {DINING_COURSES.map((item) => (
                <div
                  key={item.course}
                  className="pb-6 border-b border-[#101512]/10 last:border-b-0 md:last:border-b"
                >
                  <p className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#B69A69] mb-2">
                    {item.course}
                  </p>
                  <h4 className="font-serif-editorial text-2xl text-[#101512] mb-2">
                    {item.dish}
                  </h4>
                  <p className="text-sm text-[#101512]/68 leading-relaxed mb-3">
                    {item.description}
                  </p>
                  <p className="text-xs text-[#142D26] font-medium">
                    Pairing — {item.pairing}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
};

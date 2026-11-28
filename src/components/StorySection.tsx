import React from 'react';
import { motion } from 'motion/react';
import { IMAGES } from '../data/hotelData';

export const StorySection: React.FC = () => {
  return (
    <section
      id="story"
      className="relative bg-[#F4F0E8] text-[#101512] py-24 md:py-36 border-b border-[#101512]/8"
      aria-labelledby="story-heading"
    >
      <div className="max-w-[1400px] mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Editorial Column */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.75, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-5 lg:sticky lg:top-28"
          >
            <p className="font-mono-tabular text-[11px] uppercase tracking-[0.26em] text-[#B69A69] mb-4">
              03 · Our Story
            </p>

            <h2
              id="story-heading"
              className="font-serif-editorial text-4xl sm:text-5xl lg:text-[3.75rem] leading-[1.04] font-normal tracking-[-0.015em] text-[#101512] text-balance"
            >
              Rooted in Heritage.
              <br />
              Designed for Tomorrow.
            </h2>

            <div className="mt-8 space-y-5 text-sm md:text-[15px] text-[#101512]/72 leading-[1.8]">
              <p>
                Set along quiet Lotus Garden Road in Battambang, Sovanora reimagines the poetic
                restraint of classical Cambodian architecture for unhurried contemporary living.
              </p>
              <p>
                Warm limewashed plaster, hand-finished espresso teak, and deep swept shingle eaves
                temper the tropical sun while framing long, meditative sightlines across still
                water and flowering frangipani groves.
              </p>
            </div>

            <div className="mt-10 pt-8 border-t border-[#101512]/12 grid grid-cols-2 gap-8">
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#B69A69] mb-1.5">
                  Architecture
                </p>
                <p className="font-serif-editorial text-xl text-[#101512]">
                  Khmer Proportions
                </p>
                <p className="mt-1 text-xs text-[#101512]/60 leading-relaxed">
                  Swept ceramic-shingle roofs, louvered timber doors, and cooling stone colonnades.
                </p>
              </div>
              <div>
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.2em] text-[#B69A69] mb-1.5">
                  Philosophy
                </p>
                <p className="font-serif-editorial text-xl text-[#101512]">
                  Quiet Stillness
                </p>
                <p className="mt-1 text-xs text-[#101512]/60 leading-relaxed">
                  Just 24 private rooms and villas arranged around mirrored lotus water courts.
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Architectural Photography Composition */}
          <div className="lg:col-span-7 space-y-8">
            <motion.figure
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
              className="group overflow-hidden bg-[#E5DDD0]"
            >
              <div className="aspect-[4/3] w-full overflow-hidden">
                <img
                  src={IMAGES.exterior}
                  alt="Sovanora Heritage Hotel limewashed colonnade, teak glass doors, and basalt lotus fountain"
                  className="w-full h-full object-cover transition-transform duration-1000 ease-out group-hover:scale-[1.03]"
                  loading="lazy"
                  referrerPolicy="no-referrer"
                />
              </div>
              <figcaption className="px-1 pt-3 flex items-center justify-between text-[11px] uppercase tracking-[0.18em] text-[#101512]/55 bg-[#F4F0E8]">
                <span>South Arrival Colonnade & Lotus Court</span>
                <span className="font-mono-tabular">Battambang · Est. Sanctuary</span>
              </figcaption>
            </motion.figure>

            <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center">
              <motion.figure
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.1 }}
                className="sm:col-span-7 overflow-hidden bg-[#E5DDD0]"
              >
                <div className="aspect-[4/3] w-full overflow-hidden">
                  <img
                    src={IMAGES.khmerDetails}
                    alt="Hand-carved teak Khmer screen, travertine stone, celadon ceramic vase with frangipani, and woven Cambodian silk"
                    className="w-full h-full object-cover"
                    loading="lazy"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.figure>

              <motion.div
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.8, delay: 0.18 }}
                className="sm:col-span-5 sm:pl-4"
              >
                <p className="font-mono-tabular text-[11px] uppercase tracking-[0.22em] text-[#B69A69] mb-3">
                  Materiality
                </p>
                <p className="font-serif-editorial text-2xl text-[#101512] leading-snug mb-3">
                  “Every surface is chosen to soften with monsoon rain and morning light.”
                </p>
                <p className="text-xs text-[#101512]/62 leading-relaxed">
                  Local Battambang sandstone, hand-thrown celadon vessels, and naturally dyed
                  golden silk crafted by village artisans.
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

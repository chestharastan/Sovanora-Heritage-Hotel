import React, { useState } from 'react';
import { ChevronDown, Phone } from 'lucide-react';
import { BRAND_INFO, DINING_COURSES, IMAGES } from '../data/hotelData';
import { ImageReveal, Reveal, SplitText } from './Reveal';

const HOURS = [
  { meal: 'Breakfast', time: '06:30 – 10:30' },
  { meal: 'Afternoon tea by the pool', time: '14:00 – 17:00' },
  { meal: 'Dinner', time: '18:30 – 22:00' },
];

export const DiningSection: React.FC = () => {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section id="dining" className="bg-paper py-20 md:py-28" aria-labelledby="dining-heading">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-center">
          <div className="lg:col-span-7 lg:order-2">
            <ImageReveal from="right" parallax={4} className="aspect-[4/3] overflow-hidden rounded-2xl bg-celadon">
              <img
                data-reveal-img
                src={IMAGES.lotusDining}
                alt="Lotus & Ember, the hotel’s open-air restaurant beside the pool, lit by lanterns"
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </ImageReveal>
          </div>

          <div className="lg:col-span-5 lg:order-1">
            <SplitText id="dining-heading" text="Eat at Lotus & Ember" className="text-4xl sm:text-5xl leading-[1.1]" />
            <Reveal delay={0.15} as="p" className="mt-5 text-[1.0625rem] text-teak/80 max-w-[60ch]">
              Our open-air restaurant sits beside the pool. The kitchen cooks Khmer food with local
              rice, lotus, river herbs and Kampot pepper, much of it over a wood fire. Breakfast is
              included with every room.
            </Reveal>

            <Reveal items="tr" stagger={0.1} delay={0.2}>
            <table className="mt-8 w-full text-left">
              <caption className="sr-only">Opening hours</caption>
              <tbody className="divide-y divide-teak/10 border-y border-teak/10">
                {HOURS.map((row) => (
                  <tr key={row.meal}>
                    <th scope="row" className="py-3 font-normal text-teak/80">
                      {row.meal}
                    </th>
                    <td className="py-3 text-right font-medium tabular-nums">{row.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            </Reveal>

            <Reveal delay={0.35} stagger={0.1} className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setMenuOpen((prev) => !prev)}
                aria-expanded={menuOpen}
                aria-controls="tasting-menu"
                className="btn-primary"
              >
                {menuOpen ? 'Hide the dinner menu' : 'See the dinner menu'}
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${menuOpen ? 'rotate-180' : ''}`}
                  aria-hidden="true"
                />
              </button>
              <a href={`tel:${BRAND_INFO.phone.replace(/\s/g, '')}`} className="btn-secondary">
                <Phone className="w-4 h-4" aria-hidden="true" />
                Call to book a table
              </a>
            </Reveal>
          </div>
        </div>

        <div id="tasting-menu" hidden={!menuOpen} className="mt-12 rounded-3xl bg-celadon p-6 sm:p-10">
          <h3 className="text-3xl">Four-course tasting dinner</h3>
          <p className="mt-2 text-teak/75">Served every evening. Each course comes with a suggested drink.</p>
          {menuOpen && (
          <Reveal as="ol" immediate stagger={0.1} className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-8">
            {DINING_COURSES.map((item) => (
              <li key={item.course}>
                <p className="text-sm font-medium text-silk-deep">{item.course}</p>
                <h4 className="mt-1 font-display text-2xl leading-snug">{item.dish}</h4>
                <p className="mt-2 text-[0.95rem] text-teak/80">{item.description}</p>
                <p className="mt-2 text-[0.95rem] text-jade">With {item.pairing}</p>
              </li>
            ))}
          </Reveal>
          )}
        </div>
      </div>
    </section>
  );
};

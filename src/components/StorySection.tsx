import React from 'react';
import { Coffee, Map, UtensilsCrossed, Waves } from 'lucide-react';
import { IMAGES } from '../data/hotelData';
import { Develop } from './Reveal';

const FACTS = [
  {
    icon: Coffee,
    title: 'Breakfast included',
    text: 'Served every morning at our restaurant, Lotus & Ember.',
  },
  {
    icon: Waves,
    title: '28-metre pool',
    text: 'Right in the middle of the hotel. Villas have their own plunge pools too.',
  },
  {
    icon: UtensilsCrossed,
    title: 'Restaurant on site',
    text: 'Khmer food cooked over a wood fire, open from breakfast to dinner.',
  },
  {
    icon: Map,
    title: 'Local trips',
    text: 'Private tours of Battambang and the countryside, arranged by our team.',
  },
];

export const StorySection: React.FC = () => {
  return (
    <section id="story" className="bg-paper py-20 md:py-28" aria-labelledby="story-heading">
      <div className="max-w-[1280px] mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6 lg:order-2">
          <h2 id="story-heading" className="text-[2.75rem] sm:text-[3.5rem] leading-[1.04]">
            Welcome to Sovanora
          </h2>
          <p lang="km" className="mt-3 text-xl text-silk-deep" title="“Welcome” in Khmer">
            សូមស្វាគមន៍
          </p>

          <div className="mt-7 space-y-4 text-[1.0625rem] text-teak/80 max-w-[60ch]">
            <p>
              Sovanora is a small hotel on Lotus Garden Road in Battambang, Cambodia. It’s built in
              the classic Khmer style, with limewashed walls, carved teak doors and deep tiled roofs
              that keep the rooms cool.
            </p>
            <p>It’s a place to slow down: swim, eat well, and see the countryside at your own pace.</p>
          </div>

          <ul className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-10 gap-y-6 border-t border-teak/15 pt-8">
            {FACTS.map(({ icon: Icon, title, text }) => (
              <li key={title}>
                <p className="flex items-center gap-2.5 font-medium text-teak">
                  <Icon className="w-[18px] h-[18px] text-jade shrink-0" aria-hidden="true" />
                  {title}
                </p>
                <p className="mt-1 text-[0.95rem] text-teak/75">{text}</p>
              </li>
            ))}
          </ul>
        </div>

        {/* The photograph develops once as it comes into view */}
        <Develop className="lg:col-span-6 lg:order-1 aspect-[4/5] overflow-hidden bg-celadon-deep">
          <img
            data-develop
            src={IMAGES.exterior}
            alt="The hotel’s limewashed colonnade with teak doors and a stone lotus fountain"
            className="w-full h-full object-cover"
            loading="lazy"
          />
        </Develop>
      </div>
    </section>
  );
};

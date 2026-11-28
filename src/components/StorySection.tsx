import React from 'react';
import { Coffee, Map, UtensilsCrossed, Waves } from 'lucide-react';
import { IMAGES } from '../data/hotelData';
import { ImageReveal, Reveal, SplitText } from './Reveal';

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
    <section
      id="story"
      className="bg-paper py-20 md:py-28"
      aria-labelledby="story-heading"
    >
      <div className="max-w-[1280px] mx-auto px-5 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
        <div className="lg:col-span-6">
          <SplitText id="story-heading" text="Welcome to Sovanora" className="text-4xl sm:text-5xl leading-[1.1]" />
          <Reveal delay={0.2}>
            <p lang="km" className="mt-2 text-xl text-silk-deep" title="“Welcome” in Khmer">
              សូមស្វាគមន៍
            </p>
          </Reveal>

          <Reveal className="mt-6 space-y-4 text-[1.0625rem] text-teak/80 max-w-[60ch]">
            <p>
              Sovanora is a small hotel on Lotus Garden Road in Battambang, Cambodia. It’s built in
              the classic Khmer style, with limewashed walls, carved teak doors and deep tiled roofs
              that keep the rooms cool.
            </p>
            <p>
              There are just 24 rooms and villas, set around a pool and two lotus ponds. It’s a place
              to slow down: swim, eat well, and see the countryside at your own pace.
            </p>
          </Reveal>

          <Reveal as="ul" className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-7">
            {FACTS.map(({ icon: Icon, title, text }) => (
              <li key={title} className="flex gap-4">
                <span className="shrink-0 w-11 h-11 rounded-full bg-celadon text-jade inline-flex items-center justify-center">
                  <Icon className="w-5 h-5" aria-hidden="true" />
                </span>
                <div>
                  <p className="font-medium text-teak">{title}</p>
                  <p className="mt-0.5 text-[0.95rem] text-teak/70">{text}</p>
                </div>
              </li>
            ))}
          </Reveal>
        </div>

        <figure className="lg:col-span-6">
          <ImageReveal parallax={4} className="aspect-[4/3] lg:aspect-[4/5] overflow-hidden rounded-2xl bg-celadon">
            <img
              data-reveal-img
              src={IMAGES.exterior}
              alt="The hotel’s limewashed colonnade with teak doors and a stone lotus fountain"
              className="w-full h-full object-cover"
              loading="lazy"
            />
          </ImageReveal>
          <figcaption className="mt-3 text-sm text-teak/65">
            The south colonnade, next to the lotus ponds.
          </figcaption>
        </figure>
      </div>
    </section>
  );
};

# Design: Laterite & lotus

Chosen by the client (Dec 2026) to replace the earlier pale-ground, serif, gold-accent look,
which reads as an AI default. Mode: Persuade.

## World
Angkor's laterite stone, limewashed plaster, saffron robes, lotus. Colour owns whole regions:
laterite bands are page structure, not accents.

## Colour (Committed strategy, laterite ~40-50% of the page)
| Role | Token | Hex |
|---|---|---|
| Laterite, region ground | `laterite` | #7A2E1D |
| Laterite deep, footer, hovers | `laterite-deep` | #5A2014 |
| Limewash, reading ground | `paper` | #EEEAE2 |
| Limewash shade, quiet panels | `celadon` | #E3DDD2 |
| Ink, text | `teak` | #23170F |
| Saffron, the one button | `silk` | #E0952B |
| Saffron text on limewash | `silk-deep` | #9A5610 |
| Lotus, tiny accent | `lotus` | #D9879A |
(Token names kept from the previous system so components follow the new values.)

## Type
Display: Forum (inscriptional Roman capitals, sharp wedge serifs). Text: Kantumruy Pro
(Cambodian-designed). Display max 6rem, body 16-17px, measure under 70ch.

## Shape
Photographs square-cornered, no captions under them. One button style: saffron fill, ink text,
4px radius, steps up on hover and presses on click. Panels 6px radius at most. No identical card
grids: rooms are photo-led rows.

## Motion
Crafted moments only: intro loader, hero entrance, scroll-scrubbed film, word-highlight statement,
room photos wipe open, the About photo develops, map pins appear in turn. Hovers: lift 2px, photo
zoom 1.03, underlines draw. No uniform fade-ups, no count-ups, no loops.

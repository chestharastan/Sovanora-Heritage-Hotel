# Design: Paddy & lotus

Chosen by the client (Dec 2026) to replace the earlier pale-ground, serif, gold-accent look,
which reads as an AI default. Mode: Persuade. First built in Angkor laterite red-brown; the client
then switched the region colour to deep rice-paddy green and asked for a full-screen hero photo.

## World
Rice paddies, limewashed plaster, saffron robes, lotus. Colour owns whole regions:
paddy-green bands are page structure, not accents.

## Colour (Committed strategy, paddy green ~40-50% of the page)
| Role | Token | Hex |
|---|---|---|
| Paddy green, region ground | `paddy` (also `jade`) | #173A2C |
| Paddy deep, footer, hovers | `paddy-deep` | #0F2A1F |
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

## Hero
The film fills the whole screen; the booking fields sit on a see-through paddy band (75%, light
blur for legibility) over the foot of the photo.

## Shape
Photographs square-cornered, no captions under them. One button style: saffron fill, ink text,
4px radius, steps up on hover and presses on click. Panels 6px radius at most. No identical card
grids: rooms are photo-led rows.

## Motion
Crafted moments only: intro loader, hero entrance, scroll-scrubbed film, word-highlight statement,
room photos wipe open, the About photo develops, map pins appear in turn. Hovers: lift 2px, photo
zoom 1.03, underlines draw. No uniform fade-ups, no count-ups, no loops.

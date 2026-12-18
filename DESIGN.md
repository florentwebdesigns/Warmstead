# Warmstead design system

The site should feel like late-afternoon light in a lived-in room: caramel
leather, cream wool, walnut and stone, with deep shadow for contrast. The hero
film sets that mood and everything else follows it.

## Color

| Token | Hex | Role |
| --- | --- | --- |
| Espresso | `#302016` | Text, navigation, primary buttons, footer |
| Walnut | `#68452F` | Secondary text, the gifting section, depth |
| Caramel | `#B77C4D` | Accents only: the hearth flame, markers, bag count, gift CTA |
| Caramel deep | `#9A6338` | Caramel when it must be read on ivory (meets AA) |
| Oat | `#E9DCCB` | Newsletter band, image placeholders, light text on dark |
| Linen | `#F1E9DD` | Alternate section ground between ivory and oat |
| Ivory | `#F8F4ED` | Page background, text on photography |
| Hearth | `#1E140D` | The darkest warm tone, under photography and the announcement bar |

Mostly ivory and linen, with two deliberate dark moments (the walnut gift
section and the espresso footer) so the page has rhythm instead of being brown
all the way down.

## Type

- **Newsreader** (variable, optical sizing) for display and titles, set light
  (300) and tight at large sizes, like a magazine coverline.
- **Hanken Grotesk** for body, navigation and buttons.
- Small uppercase markers are used only where they carry meaning (hero, gift
  edit, footer column headings, product type).

## Shape and motion

- Squared edges (1px radius) and hairline borders; no pills, no soft-shadow cards.
- Motion is slow and settling (`cubic-bezier(.22,1,.36,1)`): the hero headline
  rises line by line once, photographs open like a curtain as they enter, and
  hover states are gentle zooms. Everything respects `prefers-reduced-motion`,
  and the hero film has a pause control.
- A faint film grain sits over hero and editorial photography so stills and
  film feel like one shoot.

## Layout

Each home section has its own composition: full-bleed film, an asymmetric
collection spread, a staggered product grid, an overlapping editorial pair, a
sticky-title bestseller layout, a collage for gifts, a centered manifesto and a
split newsletter band. Mobile layouts are designed separately: swipeable
collection rail, full-screen menu, edge-to-edge gallery.

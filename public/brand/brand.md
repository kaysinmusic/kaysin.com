# Kaysin — brand guidelines

Kaysin is a Los Angeles-based DJ and producer; A&R for Repopulate Mars, South of Saturn and
North of Neptune. The brand is the night the music lives in: deep navy, ice-blue light, one
periwinkle accent, a drawn italic wordmark, and photography from the booth.

## Using this file

- **Fixed** — do not change: the three colors, the wordmark artwork, the two typefaces,
  uppercase headings, the one accent rule.
- **Flexible** — layout, spacing, photo choice, section order. Decide by what the release or
  the show needs.
- **Ask first** — new colors, a second accent, redrawing or retyping the wordmark, stretching
  type, dropping uppercase on headings.

## Color

| Name | Hex | Role |
|---|---|---|
| Navy | #131D2A | The dark canvas. Hero, about, menu, player surfaces |
| Ice | #DCEDFF | The light canvas and the light ink. Music, tour and live sections |
| Periwinkle | #94B0DA | The one accent: buttons, play controls, hairlines, focus |

Approved pairs (measured): Ice on Navy 14.2:1 AAA · Navy on Ice 14.2:1 AAA ·
Navy on Periwinkle 7.7:1 AA · Periwinkle on Navy 7.7:1 AA.
Never: Periwinkle on Ice (1.9:1), Periwinkle text on Ice, a second accent color.
Proportion: Ice 48%, Navy 40%, Periwinkle 12%. Periwinkle is a light, not a wall.

## Logo

The wordmark is drawn artwork — six italic glyphs, drawn once, never retyped in a font.
Files: `/images/wordmark.svg` (ink, for light grounds), `/images/wordmark-white.svg`
(for navy), `/images/wordmark.png` (raster fallback). In the site hero the glyphs draw
themselves with a stroke animation, letter by letter. Use the white artwork on navy or on
photography; the ink artwork on ice. Never set it in periwinkle on ice.

## Typography

- **Archivo** — headings, menu, buttons. Uppercase always. Headings weight 500,
  letter-spacing −0.045em at display sizes; the mobile menu uses weight 900 stretched 125%.
  Files: `/fonts/archivo-normal-latin.woff2`, `archivo-125-900-latin.woff2` (OFL).
- **Istok Web** — body text, bios, captions. 400 and 700. `/fonts/istok-regular.ttf`,
  `istok-bold.ttf` (OFL).

Scale: display clamp(40–66px) Archivo 500 uppercase · section heads clamp(22–32px) ·
hero subtitle 13–17px uppercase +0.04em · body 16px Istok · captions 12–13px ·
micro 10–11px uppercase +0.025em for service links.

## Motion

One curve: `cubic-bezier(.23, 1, .32, 1)` — fast out, soft landing. Hovers 140–220ms,
nav underline 170ms, pressed states 120ms. Lenis smooth scroll sitewide; the mobile menu
opens with a circular clip-path reveal from the trigger. The 4.2-second hero wordmark
entrance plays on each homepage load and offers a Skip control. The hero video waits on
its opening frame while the wordmark draws, then plays from the start as the entrance
reveals it. With reduced motion, the intro is skipped. Small interface transitions stay
quick; the hero entrance is the exception.

## Voice

Plain and factual, like a good bio. Names, labels, venues, facts. "Los Angeles-based DJ
and producer. A&R for Repopulate Mars, South of Saturn, and North of Neptune." No hype
adjectives — the credits do the talking. Sentence case in sentences, uppercase in type.

## Interface

Pill buttons: periwinkle fill, navy text, uppercase 12px, circular arrow chip.
Rows, not cards: catalogue entries are hairline rows. The audio player docks at the bottom,
periwinkle surface, navy ink. Hairlines are periwinkle at low strength on ice.

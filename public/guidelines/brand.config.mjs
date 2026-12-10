// Kaysin brand guidelines — content source. Edit this file, then rebuild:
// node ~/.agents/skills/brand-guidelines/template/build.mjs public/guidelines/brand.config.mjs
// The generated HTML in this folder is output, not source.

const ARCHIVO = "'Archivo', system-ui, sans-serif";
const ISTOK = "'Istok Web', ui-serif, sans-serif";

export default {
  name: 'Kaysin',
  description: 'How Kaysin looks and sounds: wordmark, color, type, motion, photography and voice.',
  updated: '2026-12-06',
  overview: 'Kaysin is a Los Angeles DJ and producer, and A&R for Lee Foss’ Repopulate Mars, South of Saturn and North of Neptune. This guide covers the look and sound of the night the music lives in.',
  base: '/guidelines/',
  publicDir: '..',
  chip: '/icon.png',
  heroLogo: '/images/wordmark-white.svg',
  favicon: '/icon.png',
  brandFile: '/guidelines/brand.md',
  preload: ['/fonts/archivo-normal-latin.woff2', '/fonts/istok-regular.ttf'],
  fonts: [
    { family: 'Archivo', src: '/fonts/archivo-normal-latin.woff2', weight: '100 900' },
    { family: 'Archivo', src: '/fonts/archivo-125-900-latin.woff2', weight: '900', stretch: '125%' },
    { family: 'Istok Web', src: '/fonts/istok-regular.ttf', weight: '400' },
    { family: 'Istok Web', src: '/fonts/istok-bold.ttf', weight: '700' },
  ],
  type: { display: ARCHIVO, text: ISTOK, mono: ARCHIVO, displayWeight: 500, displayTracking: '-0.045em', displayTransform: 'uppercase', labelWeight: 500, labelTracking: '-0.02em' },
  motion: { ease: 'cubic-bezier(0.23, 1, 0.32, 1)', fast: 140, base: 180, slow: 300, hero: 300 },
  radius: 6,

  colors: {
    Navy: '#131D2A', Ice: '#DCEDFF', Periwinkle: '#94B0DA',
  },

  theme: {
    // Ice: the light side — the music, tour and live sections. Navy ink on ice.
    light: {
      canvas: 'Ice', rail: '#CFE3FA', surface: '#EAF4FF', tile: '#D6E7FB', tile2: '#C9DEF5',
      fill: 'color-mix(in srgb, #131D2A 5%, transparent)', fill2: 'color-mix(in srgb, #131D2A 9%, transparent)',
      ink: 'Navy', ink2: 'color-mix(in srgb, #131D2A 78%, transparent)', ink3: 'color-mix(in srgb, #131D2A 72%, transparent)', ink4: 'color-mix(in srgb, #131D2A 40%, transparent)',
      line: 'color-mix(in srgb, #94B0DA 55%, transparent)', line2: 'color-mix(in srgb, #131D2A 26%, transparent)',
      focus: 'Navy', accentFill: 'Periwinkle', accentInk: 'Navy',
      band: '#D8E8FB', band2: '#CFE2F7', bandHover: '#C3D9F3',
      heroBg: 'Navy', heroInk: 'Ice',
      okBg: 'color-mix(in srgb, #94B0DA 45%, transparent)', okInk: 'Navy',
      badBg: 'color-mix(in srgb, #131D2A 12%, transparent)', badInk: 'Navy',
      swLine: 'color-mix(in srgb, #131D2A 14%, transparent)',
      shadowPop: '0 0 0 1px rgba(19,29,42,.08), 0 2px 6px rgba(19,29,42,.06), 0 10px 24px -12px rgba(19,29,42,.25)',
    },
    // Navy: the night — hero, about, menu, the player. Ice ink on navy.
    dark: {
      canvas: 'Navy', rail: '#0E1620', surface: '#1A2636', tile: '#1A2636', tile2: '#21304A',
      fill: 'color-mix(in srgb, #DCEDFF 6%, transparent)', fill2: 'color-mix(in srgb, #DCEDFF 10%, transparent)',
      ink: 'Ice', ink2: 'color-mix(in srgb, #DCEDFF 82%, transparent)', ink3: 'color-mix(in srgb, #DCEDFF 60%, transparent)', ink4: 'color-mix(in srgb, #DCEDFF 42%, transparent)',
      line: 'color-mix(in srgb, #94B0DA 30%, transparent)', line2: 'color-mix(in srgb, #94B0DA 48%, transparent)',
      focus: 'Periwinkle', accentFill: 'Periwinkle', accentInk: 'Navy',
      band: '#182233', band2: '#1D2940', bandHover: '#25335O'.replace('O','0'),
      heroBg: '#0E1620', heroInk: 'Ice',
      okBg: 'color-mix(in srgb, #94B0DA 28%, transparent)', okInk: 'Ice',
      badBg: 'color-mix(in srgb, #DCEDFF 10%, transparent)', badInk: 'Ice',
      swLine: 'color-mix(in srgb, #DCEDFF 12%, transparent)',
      shadowPop: '0 0 0 1px rgba(220,237,255,.08), 0 2px 6px rgba(0,0,0,.35), 0 10px 24px -12px rgba(0,0,0,.65)',
    },
  },

  hero: {
    // Stage light through haze: two soft periwinkle beams over navy, nothing more.
    pattern: `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 640"><g fill="none" stroke="#94B0DA" stroke-opacity="0.05" stroke-width="1.2">${[80, 200, 320, 440, 560].map(x => `<line x1="${x}" y1="0" x2="${x - 160}" y2="640"/>`).join('')}</g></svg>`,
    patternSize: '640px',
    art: { type: 'pattern', motif: 'slant', alpha: 0.09, angle: 16, size: 1.2 },  },

  pages: [
    {
      file: 'index.html', nav: 'Introduction', title: 'Brand\nguidelines', cover: true,
      sections: [
        { id: 'overview', },
        {
          id: 'the-idea', label: 'The idea', body: 'A house music brand that behaves like a good night out: dark room, sharp light, nothing decorative. The site is mostly two fields — navy and ice — with periwinkle saved for the things you can press.',
          show: { type: 'numbered', items: [
            { t: 'Night first', d: 'Navy is where the brand lives. Hero, menu, about, the player — the dark is the default, not a theme.' },
            { t: 'One light', d: 'Periwinkle is the only accent. Buttons, play controls, hairlines, focus. If two things on a screen glow, one of them is wrong.' },
            { t: 'Drawn, not typed', d: 'The wordmark is artwork. It strokes itself in on the hero, letter by letter, and it is never set in a font.' },
            { t: 'The records talk', d: 'Artwork, club photos and facts carry the page. Copy stays plain; the credits do the bragging.' },
          ] },
        },
        { id: 'about-guide', label: 'About this guide', body: 'For anyone making something with Kaysin’s name on it: a flyer, a release page, a social post, a stage visual. Use the colors, type, wordmark and voice exactly as they are set out here.' },
        { id: 'for-ai', label: 'For AI', body: 'Designing with AI? Give it this guide’s brand file: <a href="/guidelines/brand.md">/guidelines/brand.md</a>. It holds every rule and links to every file.' },
      ],
    },
    {
      file: 'strategy.html', nav: 'Strategy', title: 'Strategy',
      sections: [
        { id: 'positioning', label: 'Positioning', body: 'A rising house music technician in the US dance scene — embedded in Lee Foss’ label family as release artist and head of A&R, charting on Beatport, playing the rooms people fly to. The brand does not need to shout any of that; it needs to look like it belongs in those rooms.' },
        {
          id: 'beliefs', label: 'What the brand believes', body: 'Four calls that fall out of the positioning, visible on every surface.',
          show: { type: 'dodont', rows: [
            { topic: 'Tone', do: 'Let the credits carry the page — Fisher to Vintage Culture to Tiësto is the proof.', dont: 'Write hype adjectives the facts already make redundant.' },
            { topic: 'Color', do: 'Keep periwinkle for what you can press.', dont: 'Wash sections in periwinkle or add a second accent.' },
            { topic: 'Type', do: 'Set headings in uppercase Archivo and leave them alone.', dont: 'Mix cases on headings or stretch body text.' },
            { topic: 'Imagery', do: 'Use real booth and crowd photography, dark and red-lit.', dont: 'Use stock “DJ hands on a mixer” clipart or neon cyber graphics.' },
          ] },
        },
        { id: 'audience', label: 'Who it is for', body: 'Dancers first, then the industry: label heads, promoters, booking agents, press. The site has to move a casual listener to a stream in one tap, and give a promoter the EPK and the booking email without a hunt.' },
      ],
    },
    {
      file: 'logo.html', nav: 'Logo', title: 'Logo',
      sections: [
        {
          id: 'wordmark', label: 'The wordmark', body: 'Six drawn italic glyphs — K, A, Y, S, I, N. Artwork, not a font: the shapes were drawn once and are never retyped. On the site hero they stroke themselves in, letter by letter; that draw-on is part of the logo, not a decoration added to it.',
                    show: { type: 'logo', label: 'Wordmark', w: '72%', variants: {
            light: { src: '/images/wordmark.svg', bg: 'Ice' },
            dark: { src: '/images/wordmark-white.svg', bg: 'Navy' },
          } },
        },
        {
          id: 'usage', label: 'Usage', body: 'White artwork on navy and on photography, ink artwork on ice. Give it air — nothing crowds the wordmark, no type sits closer than the height of the K.',
          show: { type: 'logoColors', items: [
            { bg: 'Ice', src: '/images/wordmark.svg', label: 'On ice' },
            { bg: 'Navy', src: '/images/wordmark-white.svg', label: 'On navy' },
            { bg: 'Periwinkle', src: '/images/wordmark.svg', label: 'On periwinkle — rare' },
          ] },
        },
        {
          id: 'misuse', label: 'Misuse', body: 'The wordmark is only ever used as supplied. If a layout seems to need a different logo, ask first.',
          show: { type: 'dodont', rows: [
            { topic: 'Artwork', do: 'Use the SVG files as supplied.', dont: 'Retype Kaysin in Archivo or any font, redraw or rearrange the glyphs.' },
            { topic: 'Color', do: 'White on navy, ink on ice.', dont: 'Set it in periwinkle on ice, or in a gradient.' },
            { topic: 'Effects', do: 'Let it sit flat on photography.', dont: 'Add shadows, outlines, glows or rotation.' },
          ] },
        },
      ],
    },
    {
      file: 'color.html', nav: 'Color', title: 'Color',
      sections: [
        {
          id: 'palette', label: 'Palette', body: 'Three colors and nothing else. Navy is the night the music plays in, ice is the light in that night, and periwinkle is the one accent — saved for things you can press. Click a tile to copy its value.',
          show: { type: 'palette', items: [
            { c: 'Navy', role: 'The dark canvas', size: 'big' },
            { c: 'Ice', role: 'The light canvas and light ink', size: 'wide' },
            { c: 'Periwinkle', role: 'The one accent: pressable things', size: 'wide' },
          ] },
        },
        {
          id: 'proportion', label: 'Proportion', body: 'Most screens are one of the two big fields — ice sections carry the music and the shows, navy carries the hero, the story and the player. Periwinkle is a light, not a wall: if a screen has two glowing things, one of them is wrong.',
          show: { type: 'proportion', items: [['Ice', 48], ['Navy', 40], ['Periwinkle', 12]] },
        },
        {
          id: 'combinations', label: 'Combinations', body: 'Contrast decides the pair, not taste. Each tile shows its measured ratio; small text needs 4.5:1.',
          show: { type: 'combos', pairs: [['Navy', 'Ice'], ['Ice', 'Navy'], ['Navy', 'Periwinkle'], ['Periwinkle', 'Navy']] },
        },
        {
          id: 'misuse', label: 'Misuse', body: 'Pairs that fail text contrast or spend the accent.',
          show: { type: 'misuse', pairs: [
            ['Ice', 'Periwinkle', 'never'],
            ['Periwinkle', 'Ice', 'never'],
          ] },
        },
        {
          id: 'night-and-light', label: 'Night and light', body: 'The brand runs in two lights and the guide ships in both — switch the theme in the rail. Navy is the default state of the brand; ice sections are where the content tables and release rows live.',
          show: { type: 'table', head: ['Role', 'Night', 'Light'], rows: [
            ['Canvas', 'Navy', 'Ice'], ['Ink', 'Ice', 'Navy'], ['Accent', 'Periwinkle', 'Periwinkle'], ['Hairlines', 'Periwinkle 30%', 'Periwinkle 55%'],
          ] },
        },
      ],
    },
    {
      file: 'typography.html', nav: 'Typography', title: 'Typography',
      sections: [
        {
          id: 'typefaces', label: 'Typefaces', body: 'Two typefaces, both open license, shipped with the site. Archivo does the shouting — always uppercase for headings and the menu. Istok Web does the talking — bios, captions, anything read for more than a glance.',
          show: { type: 'group', blocks: [
            { type: 'specimen', family: ARCHIVO, name: 'Archivo', role: 'Headings · uppercase always', abc: '& ? !', upper: true, weights: [['Medium', 500], ['Black 125%', 900]], meta: [['Classification', 'Grotesque'], ['Licence', 'OFL'], ['Used for', 'Headings, menu, buttons']] },
            { type: 'specimen', family: ISTOK, name: 'Istok Web', role: 'Body and bio text', weights: [['Regular', 400], ['Bold', 700]], meta: [['Classification', 'Humanist sans'], ['Licence', 'OFL'], ['Used for', 'Body, captions, player']] },
          ] },
        },
        {
          id: 'try-it', label: 'Try it', body: 'Type a heading in Archivo, then a line of body in Istok Web. Click the line to edit it.',
          show: { type: 'tester', fonts: [{ label: 'Archivo', family: ARCHIVO, weight: 500, min: 100, max: 900 }, { label: 'Istok Web', family: ISTOK, weight: 400, min: 400, max: 700 }], text: 'Repopulate Mars' },
        },
        {
          id: 'hierarchy', label: 'Hierarchy', body: 'A short scale keeps the page calm. Headings are uppercase Archivo with tight tracking; everything long-form is Istok at sentence case.',
          show: { type: 'hierarchy', items: [
            { role: 'Display', family: ARCHIVO, face: 'Archivo', weight: 500, weightName: 'Medium', size: '66–40', lh: '1.1', track: '-0.045em', sample: 'Music', upper: true },
            { role: 'Section head', family: ARCHIVO, face: 'Archivo', weight: 500, weightName: 'Medium', size: '32–22', lh: '1.15', track: '-0.035em', sample: 'Upcoming shows', upper: true },
            { role: 'Hero subtitle', family: ARCHIVO, face: 'Archivo', weight: 500, weightName: 'Medium', size: '17–13', lh: '1.35', track: '+0.04em', sample: 'Los Angeles-based DJ and producer', upper: true },
            { role: 'Body', family: ISTOK, face: 'Istok Web', weight: 400, weightName: 'Regular', size: 16, lh: '1.6', track: '0', sample: 'His releases span Repopulate Mars, Thrive, Sink or Swim and Myth of Nyx.' },
            { role: 'Caption', family: ISTOK, face: 'Istok Web', weight: 400, weightName: 'Regular', size: 12, lh: '1.4', track: '0', sample: 'Repopulate Mars · 2024' },
            { role: 'Service link', family: ARCHIVO, face: 'Archivo', weight: 700, weightName: 'Bold', size: 10, lh: '1', track: '+0.025em', sample: 'Spotify', upper: true },
          ] },
        },
      ],
    },
    {
      file: 'motion.html', nav: 'Motion', title: 'Motion',
      sections: [
        { id: 'overview', label: 'Overview', body: 'Small interactions are quick. The menu opens like a light coming on; the wordmark draws on each homepage load. Reduced motion skips the intro.' },
        { id: 'curve', label: 'Curve', body: 'One curve everywhere — fast out, soft landing. The nav underline uses it and so should everything new.', show: { type: 'curve', bezier: [0.23, 1, 0.32, 1], note: 'Fast out, soft landing — the expo-out family' } },
        {
          id: 'timings', label: 'Timings', body: 'Small interactions are quick. The 5.2-second hero entrance is the exception. Click a lane to play it again.',
          show: { type: 'lanes', items: [
            { ms: 120, use: 'Pressed states on buttons and chips' },
            { ms: 150, use: 'Catalogue row and play-button hovers' },
            { ms: 170, use: 'The navigation underline' },
            { ms: 220, use: 'Hero pill color and lift' },
          ] },
        },
        {
          id: 'signature', label: 'Signature moves', body: 'Three moves carry the site; anything new should be one of these or nothing.',
          show: { type: 'numbered', items: [
            { t: 'The draw-on', d: 'The hero wordmark draws in glyph by glyph on each homepage load. Skip intro is offered while it plays; reduced motion skips it.' },
            { t: 'The circle reveal', d: 'The mobile menu opens with a circular clip-path expanding from the trigger — a light coming on, not a drawer sliding.' },
            { t: 'The smooth scroll', d: 'Lenis eases the whole page. Sections rise slightly as they enter — a small translate, once.' },
          ] },
        },
        { id: 'reduced', label: 'Reduced motion', body: 'With reduced motion on, the video hero falls back to its poster, transitions come off the records and the menu, the draw-on is skipped and Lenis never starts. Nothing essential is ever carried by motion alone.' },
      ],
    },
    {
      file: 'interface.html', nav: 'Interface', title: 'Interface',
      sections: [
        {
          id: 'principles', label: 'Principles', body: 'The site is a flyer you can play: big type, real records, one dock for audio. Controls stay out of the music’s way.',
          show: { type: 'numbered', items: [
            { t: 'Pills for actions', d: 'Periwinkle fill, navy uppercase 12px text, circular arrow chip. Hover lifts 2px and deepens the shadow.' },
            { t: 'Rows, not cards', d: 'The catalogue is hairline rows, not boxed cards. Artwork, title, label — nothing else.' },
            { t: 'One dock', d: 'Audio plays in a single bottom dock: periwinkle surface, navy ink, tabular time. Only one track at a time, everywhere.' },
            { t: 'Hairlines', d: 'Periwinkle at low strength separates rows. No heavy boxes around content.' },
          ] },
        },
        {
          id: 'the-dock', label: 'The player dock', body: 'The most interactive thing the brand owns. Fixed at the bottom, dismissable, honest about what is playing.',
          show: { type: 'html', html: `<div class="g-tile" style="background:#131D2A;min-height:180px;display:flex;align-items:center;justify-content:center;padding:28px">
            <div style="width:min(640px,100%);display:flex;align-items:center;gap:14px;padding:14px 16px;background:#94B0DA;color:#131D2A;border-radius:6px;box-shadow:0 5px 28px rgba(19,29,42,.35)">
              <span style="display:grid;place-items:center;width:40px;height:40px;border-radius:50%;background:#131D2A;color:#DCEDFF;flex:0 0 40px"><svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor"><path d="m8 5 11 7-11 7Z"/></svg></span>
              <span style="min-width:0"><b style="display:block;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Lift Your Hands</b><small style="font-size:10px;opacity:.75">Kaysin</small></span>
              <span style="flex:1;height:3px;border-radius:2px;background:rgba(19,29,42,.22);position:relative"><span style="position:absolute;inset:0;width:38%;border-radius:2px;background:#131D2A"></span></span>
              <span style="font-size:11px;font-variant-numeric:tabular-nums;white-space:nowrap">1:08 / 3:24</span>
              <span style="font-size:12px;font-weight:700;white-space:nowrap">Full release</span>
            </div>
            <span class="g-tile-tag" style="color:#DCEDFF;opacity:.7">The dock — periwinkle surface, navy ink</span>
          </div>` },
        },
        {
          id: 'dodont', label: 'Do and don’t', body: 'The calls that keep every page feeling like the site.',
          show: { type: 'dodont', rows: [
            { topic: 'Buttons', do: 'One filled pill per view — the release or the tickets.', dont: 'Line up three identical filled pills.' },
            { topic: 'Text on photos', do: 'Let photography sit in frames, clean.', dont: 'Set body text directly over club photos.' },
            { topic: 'Tables', do: 'Hairline rows for catalogue and dates.', dont: 'Box every item in its own card.' },
            { topic: 'Accent', do: 'Periwinkle for pressables and hairlines.', dont: 'Periwinkle backgrounds behind long paragraphs.' },
          ] },
        },
      ],
    },
    {
      file: 'photography.html', nav: 'Photography', title: 'Photography',
      sections: [
        {
          id: 'the-look', label: 'The look', body: 'Real nights: the booth, the crowd, red light, haze. Photos are documentary, not stock — shot at actual shows, dark enough that ice type could sit next to them, never glossy press-kit poses.',
          show: { type: 'html', html: `<div class="g-tiles" style="grid-template-columns:repeat(auto-fit,minmax(200px,1fr))">
            <div class="g-tile" style="padding:8px"><img src="/images/booth-red.webp" alt="Kaysin in the booth under red light" style="width:100%;border-radius:4px;display:block"><span class="g-tile-tag">Booth, red light</span></div>
            <div class="g-tile" style="padding:8px"><img src="/images/club-crowd.webp" alt="Crowd at a night show" style="width:100%;border-radius:4px;display:block"><span class="g-tile-tag">The crowd</span></div>
            <div class="g-tile" style="padding:8px"><img src="/images/candid-night.webp" alt="Candid night moment" style="width:100%;border-radius:4px;display:block"><span class="g-tile-tag">Candid</span></div>
            <div class="g-tile" style="padding:8px"><img src="/images/booth-hands.webp" alt="Hands on the mixer" style="width:100%;border-radius:4px;display:block"><span class="g-tile-tag">The work</span></div>
          </div>` },
        },
        {
          id: 'rules', label: 'Rules', body: 'How photography is treated wherever it appears.',
          show: { type: 'dodont', rows: [
            { topic: 'Treatment', do: 'Keep photos dark and true to the room.', dont: 'Brighten, saturate or filter them into lifestyle stock.' },
            { topic: 'Framing', do: 'Frame with a small radius, 6px, no borders.', dont: 'Use rounded bubble frames, heavy borders or shadows.' },
            { topic: 'Type', do: 'Keep type off the photos or in the frame’s margin.', dont: 'Set paragraphs over busy crowd shots.' },
          ] },
        },
      ],
    },
    {
      file: 'language.html', nav: 'Language', title: 'Language',
      sections: [
        { id: 'voice', label: 'Voice', body: 'Plain and factual, like a good bio. Names, labels, venues, facts — the credits do the bragging, so the copy never has to.' },
        {
          id: 'traits', label: 'Traits', body: 'Four habits, each with the line that shows it.',
          show: { type: 'quotes', items: [
            { q: 'Los Angeles-based DJ and producer. A&R for Repopulate Mars, South of Saturn, and North of Neptune.', rule: 'Facts first', note: 'The hero says what he is and where — nothing else.' },
            { q: 'His releases span Repopulate Mars, Thrive, Sink or Swim and Myth of Nyx.', rule: 'Credits over adjectives', note: 'Never “acclaimed” or “hotly anticipated”.' },
            { q: 'See where Kaysin is playing next.', rule: 'Helpful, short', note: 'Interface copy is a sentence you could say out loud.' },
            { q: 'Loading preview', rule: 'Honest states', note: 'The player says what is happening, in plain words.' },
          ] },
        },
        {
          id: 'dodont', label: 'Do and don’t', body: 'The line-level version.',
          show: { type: 'dodont', rows: [
            { topic: 'Bio', do: 'Name the labels, the artists, the rooms.', dont: 'Write “one of the most exciting names in house music”.' },
            { topic: 'Buttons', do: 'Upcoming shows. Latest releases.', dont: 'Click here. Check it out!' },
            { topic: 'Case', do: 'Sentence case in sentences, uppercase in type.', dont: 'Title Case Every Heading manually in the copy.' },
          ] },
        },
      ],
    },
    {
      file: 'resources.html', nav: 'Resources', title: 'Resources',
      sections: [
        {
          id: 'downloads', label: 'Downloads', body: 'The current files, straight out of the site repository. If something is missing, ask before you improvise.',
          show: { type: 'downloads', items: [
            { name: 'Wordmark — ink', href: '/images/wordmark.svg', desc: 'SVG, for ice and light grounds' },
            { name: 'Wordmark — white', href: '/images/wordmark-white.svg', desc: 'SVG, for navy and photography' },
            { name: 'Wordmark — raster', href: '/images/wordmark.png', desc: 'PNG fallback' },
            { name: 'Archivo', href: '/fonts/archivo-normal-latin.woff2', desc: 'Variable WOFF2, OFL licence' },
            { name: 'Archivo black 125%', href: '/fonts/archivo-125-900-latin.woff2', desc: 'Stretched menu cut, OFL licence' },
            { name: 'Istok Web regular', href: '/fonts/istok-regular.ttf', desc: 'TTF, OFL licence' },
            { name: 'Istok Web bold', href: '/fonts/istok-bold.ttf', desc: 'TTF, OFL licence' },
            { name: 'Palette', href: '/guidelines/palette.css', desc: 'The three colors as custom properties' },
            { name: 'Palette data', href: '/guidelines/palette.json', desc: 'Colors, ratios and proportion as JSON' },
            { name: 'Brand file for AI', href: '/guidelines/brand.md', desc: 'Every rule in one markdown file' },
          ] },
        },
        { id: 'epk', label: 'Press kit', body: 'The client-approved EPK lives on Dropbox — use the current link from the project data rather than a copy. Live dates come from Bandsintown; never invent tour dates.' },
      ],
    },
  ],
};

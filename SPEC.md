# SPEC.md — Society of Play (static site)

Source of truth for the Vite + React + TS + Tailwind rebuild.
Figma: https://www.figma.com/design/ra27l49PojnlUCstEaGQUR/society-of-play?node-id=463-535172

Status legend: CONFIRMED from brief / PLACEHOLDER verify in Figma Inspect before building.

## 0. Provenance (2026-12-08)

- Repo lleoparden/society-of-play was deleted; recreated 2026-12-08 with scaffold v0.1.
- Prior SPEC draft (Claude chat 78fbfbd6, 2026-11-27, account B) recovered: only the hero is grounded — bold orange condensed FEELS REAL on charcoal with small surrounding labels. Everything else was inferred placeholders.
- Canvas thumbnails (oEmbed 2026-11-30, 2026-12-08): zoomed-out canvas shows many frames, playful palette. Full-res audit still required in browser from node 463-535172.
- Same-name real org (do NOT copy blindly): Society of Play 501(c) game-dev community, societyofplay.net, events/talks/postmortems/tutorials/workshops/game-jams, Discord, Arcade Launcher, CC0 assets. Use only if Figma matches.

## 1. Design tokens (PLACEHOLDER — fill in Prompt 0 audit)

- ink (charcoal) #1B1B1D page bg / raised #242427 cards / line #3A3A3F borders
- flame (orange) #FF5B1F headlines+CTA / dim #C9460F hover
- paper #F3EFE7 primary text / mute #A8A59E secondary / focus ring #FFD2BF
- Display: Anton (alt Bebas Neue / Barlow Condensed 800), uppercase condensed, leading 0.85-0.9 — identify real font in Figma
- Body: Inter 400/500/600. Label/micro: Space Mono or tracked uppercase Inter (small hero labels).
- Type scale fluid via clamp: hero 25vw cap 96px (375) / 18vw cap 180px (768) / ~280px (1280); h2 36/48/64; h3 24/28/32; body 16/17/18; label 11-12px tracked.
- Spacing base 4px; gutter 16/32/48; max content 1280 (hero may bleed); section pad 64/96/128; radius 0 brutalist, pill 999 for tags/CTA; 1px ink-line borders.
- Contrast rule: flame on ink ~5.5:1 ok for large text only; body in paper. Re-check with real hex.

## 2. Component tree

App: SkipLink, Header (Logo, Nav desktop-inline / mobile MenuDrawer, CTA Button), main (Hero: DisplayHeadline FEELS REAL + LabelCluster; Marquee ticker; Manifesto; PlayGrid cards; Events rows; Community stats+quote; CtaBanner), Footer.
Primitives src/components/ui: Container, Section, Button, Label, Eyebrow, Heading, Card, Tag, Icon, VisuallyHidden. Layout: Header, Footer, MenuDrawer. Sections in src/sections, content in src/data (typed .ts, images in src/assets with alt+w+h, no hardcoded copy).

## 3. Breakpoints (mobile-first, Tailwind md + xl only)

- base 0 = 375 design frame; md 768px; xl 1280px. Fluid between, test 375/768/1280 plus 320/1920 sanity. No horizontal scroll at 320+.
- Hero headline vw-capped, never wraps mid-word; may stack FEELS/REAL on mobile, one line at xl (verify).
- Label cluster: absolute at md+, wrapped row on mobile. Grids 1col -> 2col md -> 3/4col xl.

## 4. Tailwind theme (shape, frozen after audit)

- colors: ink{DEFAULT,raised,line}, flame{DEFAULT,dim}, paper{DEFAULT,mute}, focus. fonts: display, body, label. sizes clamp-based. screens {md:768px, xl:1280px} replacing defaults. radius pill. maxWidth content 1280. marquee keyframes translateX 0->-50%% linear infinite. CSS vars --gutter, --section-y. Fonts self-hosted, display swap.

## 5. Sections build order

0 Audit (list frames, real tokens, correct this SPEC) / 1 Scaffold+foundation / 2 Header+MenuDrawer / 3 Hero FEELS REAL + labels (anchor 463-535172) / 4 Marquee / 5 Manifesto / 6 PlayGrid (games.ts) / 7 Events (events.ts) / 8 Community / 9 CtaBanner / 10 Footer / 11 Polish (Lighthouse 95+, OG/meta/favicon, build+deploy).
Order/count adjusts after audit; extra frames go after 9.

## 6. Data shapes

- site.ts {name, tagline, url, meta{title,description,ogImage}, socials: Link[]} / nav.ts links / games.ts / events.ts {title,date,kind,link} / community.ts stats+quotes.

## 7. A11y + responsive notes

- landmarks header/nav/main/section[aria-labelledby]/footer; one h1 (hero); sequential h2/h3; hero real text; decorative labels aria-hidden or logical order; skip link + 2px focus-visible ring; touch targets 44px; marquee pause on hover/focus + off under reduced-motion (duplicate aria-hidden); drawer aria-expanded/controls + trap + Esc + focus restore + scroll lock; external links rel noopener + indicated; lang en, meaningful title.
- Images lazy except hero, explicit dims, srcset where possible. color-scheme dark. No heavy anim libs (IntersectionObserver only).

## 8. Open questions for Prompt 0

1. Exact display/label fonts + weights? 2. Real hex charcoal/orange/accents? 3. Full frame list + in-scope routes? 4. Illustrations/photos to export (@2x paths)? 5. Prototype animations/interactions? 6. Exact copy deck per frame (mark lorem [LOREM])?

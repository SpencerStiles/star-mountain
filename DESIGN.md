# Design System — Star Mountain Roasters

## Product Context
- **What this is:** Marketing/brand landing page for a family-owned gourmet coffee roastery
- **Who it's for:** Coffee enthusiasts, wholesale buyers, local SLC community, gift buyers
- **Space/industry:** Premium/specialty coffee, artisan food & beverage, heritage brands
- **Project type:** Marketing site (single-page scroll with 8 sections)

## Aesthetic Direction
- **Direction:** Organic Luxury / Heritage Warmth
- **Decoration level:** Intentional — grain texture overlay (already implemented), subtle warm section surfaces, occasional editorial typography as primary element
- **Mood:** Finding a well-worn journal in a mountain cabin at 6am. Warm, not cold. Precious, not sterile. Thirty years of family craft, not a tech startup.
- **Reference sites:** Onyx Coffee Lab (onyxcoffeelab.com) — editorial dark direction; Intelligentsia (intelligentsiacoffee.com) — bold type, but cold charcoal we deliberately avoid

## Typography
- **Display/Hero:** Cormorant Garamond — the right level of precious for a 30-year heritage brand. Elegant, slightly old-world, the "fine dining" of serif fonts. Use weights 300–500 only; 300 italic for pull quotes and accent moments.
- **Body:** Instrument Sans — replaces DM Sans. Same clean legibility, more warmth and humanist character. DM Sans is now the coffee-site cliché; Instrument Sans is distinctive without being mannered.
- **UI/Labels:** Instrument Sans 500, 11px, letter-spacing 0.18em, uppercase — for eyebrows, section labels, navigation, badges
- **Code:** Not needed for a marketing site
- **Loading:** Google Fonts CDN
  ```
  https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,300;0,400;0,500;0,600;0,700;1,300;1,400;1,500&family=Instrument+Sans:ital,wght@0,400;0,500;0,600;1,400&display=swap
  ```
  CSS variables: `--font-display: 'Cormorant Garamond', Georgia, serif` / `--font-body: 'Instrument Sans', system-ui, sans-serif`
- **Scale:**
  | Name         | Size         | Weight | Leading | Role                        |
  |--------------|-------------|--------|---------|------------------------------|
  | Display XL   | 96–120px    | 300    | 0.95    | Hero headline                |
  | Display L    | 64–80px     | 400    | 1.0     | Section titles               |
  | Display Italic | 48–60px   | 300i   | 1.05    | Pull quotes, accent moments  |
  | Display M    | 36–44px     | 400    | 1.1     | Card titles, subheads        |
  | Display S    | 24–28px     | 400    | 1.15    | Small headings               |
  | Body L       | 20px        | 400    | 1.6     | Lead paragraphs              |
  | Body M       | 16px        | 400    | 1.65    | Default body copy            |
  | Body S       | 14px        | 400    | 1.5     | Captions, fine print         |
  | Label        | 11px        | 500    | 1.4     | Eyebrows, nav, badges (uppercase, tracking 0.18em) |

## Color
- **Approach:** Restrained — amber is interactive, gold is decorative, warm neutrals carry the rest. Color is rare and meaningful.
- **Deep BG:** `#0f0b09` — warm-brown black (NOT cold charcoal). This warmth differentiates us from competitors like Intelligentsia. It makes dark feel welcoming, not clinical. Double down on this.
- **Section BG:** `#1a1210` — slightly lighter for alternating sections
- **Card BG:** `#2d1f18` — cards, inputs, modals
- **Strip BG:** `#2a1c13` — nav, philosophy strip, sticky elements
- **Amber:** `#d4a574` — **primary interactive accent** (links, CTAs, focus states, active labels)
- **Gold:** `#c8956c` — **decorative only** (hover states on primary, atmospheric gradients, decorative lines). Never use as a standalone interactive element.
- **Text Primary:** `#f5efe8` — headings, body on dark bg
- **Text Muted:** `#a89585` — secondary copy, metadata
- **Text Faint:** `#6b5347` — tertiary text, placeholders, disabled states
- **Border:** `#3d2b1f` — dividers, card borders
- **Border Light:** `#4a3428` — hover border state
- **Cream Surface:** `#faf6f0` — light mode background / potential hero variant
- **Semantic:** No destructive actions on this marketing site; no semantic error/warning colors needed
- **Dark mode:** This IS the dark mode. If a light variant is ever needed, use cream `#faf6f0` as base and shift text to `#1a0f0a`.

## Spacing
- **Base unit:** 8px
- **Density:** Comfortable to spacious — luxury products need breathing room
- **Scale:**
  | Token  | Value |
  |--------|-------|
  | 2xs    | 2px   |
  | xs     | 4px   |
  | sm     | 8px   |
  | md     | 16px  |
  | lg     | 24px  |
  | xl     | 32px  |
  | 2xl    | 48px  |
  | 3xl    | 64px  |
  | 4xl    | 96px  |
  | 5xl    | 128px |

## Layout
- **Approach:** Hybrid
  - **Grid-disciplined** for product content (product showcase, contact form, footer)
  - **Creative-editorial** for storytelling sections (hero, origin story, philosophy strip)
- **Grid:** 12 columns; 2-col on mobile, 4-col on tablet, 12-col on desktop
- **Max content width:** 1200px
- **Border radius:**
  | Token | Value   |
  |-------|---------|
  | sm    | 2px     |
  | md    | 4px     |
  | lg    | 8px     |
  | full  | 9999px  |

## Motion
- **Approach:** Intentional — slow and confident, never bouncy. Framer Motion is already in place; use it with these values.
- **Easing:**
  - `enter`: `cubic-bezier(0.0, 0.0, 0.2, 1.0)` (ease-out — elements arriving)
  - `exit`: `cubic-bezier(0.4, 0.0, 1.0, 1.0)` (ease-in — elements departing)
  - `move`: `cubic-bezier(0.4, 0.0, 0.2, 1.0)` (ease-in-out — elements repositioning)
- **Duration:**
  | Token  | Value  | Use case                                     |
  |--------|--------|----------------------------------------------|
  | micro  | 80ms   | Button state, icon swap, focus ring          |
  | short  | 200ms  | Hover effects, nav highlight, badge          |
  | medium | 350ms  | Card entrance, panel reveal, color transition|
  | long   | 550ms  | Hero entrance, section fade, page transition |
- **Anti-patterns:** No spring physics, no bounce easing, no staggered micro-animations on body text. Motion should feel like the brand: unhurried, deliberate.

## Editorial Typography Principle (Risk #3)
Most coffee sites let photography do all the storytelling work. Star Mountain has strong copy and a 30-year narrative — lean into editorial type as a primary design element, not just captions over photos.

**Specifically:** In the Philosophy Strip and Origin Story sections, consider large Cormorant Garamond display type (200px+) as the primary visual element. Think "Since 1994" filling the viewport, with body copy alongside it — not a headline over a warehouse photo. This is what makes the site distinctive.

## Competitive Context
- **Intelligentsia** — cold charcoal, Futura-weight geometric sans, red accent. Clinical. Our warm browns are a direct foil.
- **Onyx Coffee Lab** — editorial dark, heavy grain, halftone texture. Most similar to our direction but less warm. We're more approachable.
- **Sightglass** — light, airy, lifestyle photography. The opposite end of the spectrum.
- **Star Mountain's position:** The only warm-dark premium coffee site. Between the clinical sophistication of Intelligentsia and the lived-in warmth of a family brand.

## Decisions Log
| Date       | Decision                          | Rationale |
|------------|-----------------------------------|-----------|
| 2026-03-18 | Instrument Sans replaces DM Sans  | DM Sans is now the coffee-site cliché. Instrument Sans has more warmth and humanist character while maintaining the same legibility. |
| 2026-03-18 | Warm browns — doubled down        | Competitors use cold charcoal (Intelligentsia) or near-black (Onyx). Our `#0f0b09` warm undertone is a genuine differentiator — welcoming vs clinical. |
| 2026-03-18 | Amber = interactive, Gold = decorative | Clarified hierarchy within the existing accent palette. Prevents both colors competing for the user's attention. |
| 2026-03-18 | Editorial typography sections      | Lean into Cormorant Garamond's cinematic potential for storytelling sections rather than always deferring to photography. |
| 2026-03-18 | Initial design system created      | Created by /design-consultation after competitive research (Onyx, Sightglass, Intelligentsia). Formalizes and sharpens existing direction. |

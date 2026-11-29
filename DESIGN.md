# Sanjivani Ayurved Panchkarma Hospital — Design System & Brand Guide
**Location:** Bardoli, Surat District, Gujarat, India  
**Doctor:** Vaidya Manish A. Surti, B.A.M.S.  
**Brand Philosophy:** "Quiet Luxury Ayurveda" — Authentic, grounded, clinical, tranquil, and deeply respectful of classical Ayurvedic tradition.

---

## 1. Brand Identity & Business Information

| Attribute | English | Gujarati (ગુજરાતી) |
|---|---|---|
| **Hospital Name** | Sanjivani Ayurved Panchkarma Hospital | સંજીવની આયુર્વેદ પંચકર્મ હોસ્પિટલ |
| **Chief Physician** | Vaidya Manish A. Surti, B.A.M.S. | વૈદ્ય મનીષ એ. સુરતી (B.A.M.S.) |
| **Tagline** | Guardian of Your Good Health | તમારા સારા સ્વાસ્થ્યના રક્ષક |
| **Experience** | Since 24 years | છેલ્લા ૨૪ વર્ષથી |
| **Address** | 1st Floor, Shivam Chambers, Opp. Vamdot Petrol Pump, Station Road, Bardoli, Gujarat 394601 | પહેલો માળ, શિવમ ચેમ્બર્સ, વામદોત પેટ્રોલ પંપની સામે, સ્ટેશન રોડ, બારડોલી – ૩૯૪૬૦૧ |
| **Mobile / WhatsApp** | +91 98251 73178 | +91 98251 73178 (ફોન: ૯૮૨૫૧ ૭૩૧૭૮) |
| **Landline** | 02622-225869 | ૦૨૬૨૨-૨૨૫૮૬૯ |
| **Email** | vd.manishsurati@gmail.com | vd.manishsurati@gmail.com |
| **Timings** | Mon–Sat 9:00 AM – 1:00 PM, 4:00 PM – 8:00 PM (Editable) | સોમ–શનિ સવારે ૯:૦૦ થી ૧:૦૦, સાંજે ૪:૦૦ થી ૮:૦૦ |

---

## 2. Core Aesthetic: "Quiet Luxury Ayurveda"

### Key Principles
1. **Calm & Dignified**: Feels like a serene healing sanctuary, not a commercial clinic or generic medical portal.
2. **Authentic Tradition & Clinical Precision**: Reflects 24 years of classical Panchkarma, Nadi Parikshan, and patient care.
3. **Regional Respect**: High focus on Gujarati families and seniors in Bardoli, Surat, and South Gujarat. Text must be crystal clear, large, legible, and unclipped.

### STRICTLY AVOID
- No purple or blue gradients.
- No neon accents or glowing effects.
- No glassmorphism blobs or frosted blur bubbles.
- No emojis used as icons (e.g. 🩺, 🌿, 🏥 are forbidden; use custom 1.5px stroke SVGs only).
- No stock tech-startup layouts (floating badges, 3D clay illustrations, tech cards).
- No cartoon illustrations.
- No cluttered banners or pop-up countdowns.
- No centered-everything layouts (use editorial, asymmetric typography and grid balance).
- No placeholder "Lorem Ipsum" — use real, meaningful Ayurvedic copy in both English and Gujarati.

---

## 3. Color Palette & Distribution

| CSS Token | Hex Value | Role & Usage | Visual Weight |
|---|---|---|---|
| `--forest` | `#153D2E` | Deep Ayurvedic green. Primary brand tone, headers, high-contrast text, dark accents. | ~20% |
| `--sage` | `#2F6B4F` | Secondary green. Subheadings, borders, active indicators, secondary elements. | Supporting |
| `--ivory` | `#FBF7EF` | Main background. Warm, natural, comforting base. | ~45% |
| `--parchment` | `#F3EBDC` | Alternate section background. Subtle herbal paper tone. | ~25% |
| `--gold` | `#B58B3E` | Muted Ayurvedic gold. Hairlines, delicate icons, small metadata badges, underlines. | ~7% |
| `--maroon` | `#8E2A2A` | Classical deep red/kumkum. **Reserved exclusively** for primary CTAs and critical alert badges. | ~3% |
| `--ink` | `#1E2A24` | Primary high-legibility body copy (deep herbal charcoal). | Readability |
| `--mist` | `#E4E9E1` | Soft hairline borders, divider strokes, and subtle card outlines. | Hairlines |

**Golden Ratio Rule:** 70% Ivory/Parchment base, 20% Forest green depth, 7% Gold refinement, 3% Maroon conversion focal points.

---

## 4. Typography System

### Google Fonts
- **English Headings:** `Cormorant Garamond` (Weights: 600, 700) — Classical, dignified, and editorial.
- **English Body:** `Manrope` (Weights: 400, 500, 600) — Clean, modern, highly legible humanist sans.
- **Gujarati Headings:** `Noto Serif Gujarati` (Weights: 600, 700) — Elegant regional serif with traditional glyph curves.
- **Gujarati Body:** `Noto Sans Gujarati` (Weights: 400, 500, 600) — Clear, open counters for effortless mobile readability.

### Type Scale (Fluid via `clamp()`)
- `Display / Hero Title`: `clamp(2.5rem, 5vw + 1rem, 4.25rem)` (Line height: 1.15 EN / 1.25 GU)
- `Heading 1 / Section Title`: `clamp(2rem, 3.5vw + 0.5rem, 3rem)` (Line height: 1.2 EN / 1.35 GU)
- `Heading 2 / Card Title`: `clamp(1.35rem, 2vw + 0.5rem, 1.85rem)` (Line height: 1.3 EN / 1.45 GU)
- `Heading 3 / Subhead`: `clamp(1.15rem, 1.2vw + 0.4rem, 1.35rem)`
- `Body Large`: `clamp(1.125rem, 0.8vw + 0.85rem, 1.25rem)`
- `Body Regular`: `clamp(1.0625rem, 0.5vw + 0.85rem, 1.125rem)` (Minimum 17px on mobile screens)
- `Caption / Eyebrow`: `0.875rem` (Uppercase with `letter-spacing: 0.1em` in EN, standard tracking in GU)

### Gujarati Readability Rules
- Base line-height for Gujarati is set to `1.75` minimum to prevent matra/vowel collision (કાના, માત્રા, હ્રસ્વ-દીર્ઘ).
- Letter spacing is loosened slightly (`0.015em - 0.025em`) for optimal rendering on low-cost Android displays.
- Gujarati numerals (૦, ૧, ૨, ૩, ૪, ૫, ૬, ૭, ૮, ૯) are used in cultural prose and metrics (દા.ત. ૨૪ વર્ષ, ૧૦૦% શુદ્ધ).
- Raw telephone digits (`+919825173178`) are preserved in `href="tel:..."` and WhatsApp links to guarantee tap-to-call functionality.

---

## 5. Layout & Spatial System

- **Container Max-Width:** `1200px` (with `24px` gutter on mobile, `40px` on desktop).
- **12-Column Grid:** Modular grid with `24px` to `32px` gaps.
- **Vertical Spacing:**
  - Desktop Section Padding: `96px` to `120px` top & bottom.
  - Mobile Section Padding: `64px` top & bottom.
- **Card Geometry:** `14px` border radius with `1px solid var(--mist)`.
- **Ayurvedic Arch Motif:** Signature rounded-top frames (`border-radius: 140px 140px 14px 14px` or `border-radius: 50% 50% 14px 14px`) applied to featured photographs, hero portals, and doctor portraits.
- **Card Elevation:** Soft sanctuary shadow `0 20px 50px rgba(21, 61, 46, 0.08)` and subtle hover lift `translateY(-4px)`.

---

## 6. Decorative Motifs

1. **Gold Leaf Divider (`.gold-leaf-divider`)**: A delicate `1px` gold hairline centered with a minimal 5-petal or bilateral leaf emblem.
2. **Corner Botanical Watermarks (`.botanical-corner`)**: Ultra-subtle vector Neem and Tulsi sprigs rendered at `5%–8%` opacity in alternating section corners.
3. **Parchment Texture (`.bg-parchment`)**: Subtle warm textured organic paper background for alternate sections.

---

## 7. Button Hierarchy

1. **Primary Button (`.btn-primary`)**:
   - Background: `var(--maroon)` (`#8E2A2A`)
   - Text: `#FFFFFF`
   - Border: `1px solid rgba(255, 255, 255, 0.2)`
   - Hover: Slightly darker maroon (`#762222`), elevation shadow.
   - Purpose: Main booking, consultation, and emergency calls.
2. **Secondary Button (`.btn-secondary`)**:
   - Background: Transparent
   - Text: `var(--forest)` (`#153D2E`)
   - Border: `1.5px solid var(--forest)`
   - Hover: `var(--forest)` background with `#FFFFFF` text.
   - Purpose: Exploring treatments, reading doctor bio, viewing hospital.
3. **Text Link with Gold Accent (`.btn-text-gold`)**:
   - Color: `var(--forest)`
   - Underline: `1.5px solid var(--gold)` with `4px` underline offset.
   - Hover: Underline expands or deepens, smooth transition.

---

## 8. Custom Line Iconography (1.5px Stroke)

All icons are lightweight, hand-crafted inline SVGs with `stroke: currentColor`, `stroke-width: 1.5`, `stroke-linecap: round`, `stroke-linejoin: round`:
1. `thyroid` (Butterfly / Endocrine gland motif)
2. `diabetes` (Blood drop with botanical stem inside)
3. `weight` (Balanced lifestyle scale / measurement)
4. `pcos` (Female wellness lotus/reproductive silhouette)
5. `infertility` (Gentle family / protective embrace)
6. `stomach` (Digestive tract / Jatharagni metabolic center)
7. `spine` (Vertebral column alignment)
8. `knee` (Patella / joint articulation)
9. `elbow` (Arm joint movement)
10. `ankle` (Foot & ankle joint)
11. `fire` (Classical Agnikarma therapy sacred flame)
12. `leaf` (Pure Ayurvedic herb / herbal medicine)
13. `mortar-pestle` (Classical Ayurvedic Khal-Dasta / Aushadhi preparation)
14. `phone` (Call / appointment contact)
15. `whatsapp` (Direct chat consultation)
16. `map-pin` (Bardoli hospital location)
17. `clock` (Hospital consultation timings)

---

## 9. Bilingual Engine Architecture

- **Single Source of Truth:** `/js/i18n.js` with structured translations `{ en: {...}, gu: {...} }`.
- **Config Constants:** `/js/config.js` storing business phone numbers, address, doctor title, years of experience, and clinic timings.
- **Default Language:** Gujarati (`gu`).
- **Persistence:** Saved in `localStorage.getItem('sanjivani_lang')`.
- **URL Overrides:** Supports `?lang=en` and `?lang=gu`.
- **Instant Reactive Updates:**
  - Updates `<html lang="gu|en">` immediately.
  - Updates `<title>` and `<meta name="description">`.
  - Re-populates all elements with `data-i18n="key"` without page reloads.
  - Highlights active toggle in the header (`EN | ગુજરાતી`).
- **No Overflow Guarantee:** CSS utilizes fluid units, min-content wrapping, and language-specific letter-spacing and line-heights to eliminate clipping.

---

## 10. Motion & Accessibility

- Scroll reveal via `IntersectionObserver` with 24px subtle vertical travel (`500ms ease-out`).
- Staggered child reveals (`0.1s` delay intervals) for grid items.
- Full respect for `@media (prefers-reduced-motion: reduce)`.
- Semantic HTML tags (`<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`).
- Contrast ratios meeting WCAG 2.1 AA standards for outdoor/sunlight mobile viewing.

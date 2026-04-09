# Design Brief: Hue&Bae

**Aesthetic**: Luxury-playful feminine nail polish brand. Glossy, aspirational yet accessible. Rich jewel tones with clean minimalism.

## Tone & Differentiation
Playful sophistication meets premium beauty retail. Bold color personality without excess decoration. Elevates everyday nail polish to luxury experience. Memorable, distinctive, not generic.

## Color Palette (OKLCH)

| Token | Light | Dark | Usage |
|-------|-------|------|-------|
| Primary (Deep Purple) | 0.42 0.18 290 | 0.78 0.2 290 | Buttons, headlines, primary actions |
| Secondary (Coral-Pink) | 0.72 0.19 15 | 0.78 0.22 15 | Playful accents, secondary actions |
| Accent (Warm Gold) | 0.78 0.16 70 | 0.85 0.18 70 | Details, luxury touches, highlights |
| Background | 0.98 0.01 70 | 0.14 0.02 290 | Page backgrounds, surfaces |
| Card | 1.0 0 0 | 0.2 0.02 290 | Product cards, elevated surfaces |

## Typography
- **Display**: Figtree (elegant, brand presence, headlines)
- **Body**: DM Sans (modern, clean, readable at all sizes)
- **Mono**: Geist Mono (code, technical content)

## Elevation & Depth
Cards use soft rounded corners (12px) with subtle box shadows. Layer hierarchy: background < card < popover. Glossy product imagery creates perceived reflectivity. No harsh shadows — instead use soft, diffused elevation.

## Structural Zones

| Zone | Treatment | Background |
|------|-----------|------------|
| Header | Clean border-bottom, elevated | card (white light / deep navy dark) |
| Navigation | Primary purple links, gold on hover | Transparent over header |
| Product Grid | Card-based, 2–3 columns responsive | background (cream light / deep purple dark) |
| Footer | Subtle border-top, muted text | muted at 30% opacity |
| CTAs | Primary purple bg, coral accent alternative | Primary or secondary |

## Spacing & Rhythm
Generous breathing room. 1.5rem gaps between product cards. 2rem top/bottom section padding. Rhythm alternates: dense product grid → open whitespace → dense details.

## Component Patterns
- **Buttons**: Filled purple (primary), outlined coral (secondary), subtle gold (tertiary)
- **Cards**: Glossy appearance via shadow, sharp image corners, layered product info below
- **Inputs**: Soft borders, focus ring in primary purple
- **Badge/Tag**: Muted background with bold text for product attributes

## Motion
Smooth transitions (0.3s cubic-bezier) on hover. Card lift effect on product hover (subtle translate-y). No bouncy or playful animations — sophistication > whimsy.

## Constraints
- Light mode primary, dark mode optional for accessibility
- Jewel tone palette: no pastels, no desaturated colors
- Product imagery is hero — design supports, not competes
- No gradients on text unless accent shine effect
- Minimum contrast AA+ on all text

## Signature Detail
Glossy nail polish swatches in product grid act as color hero. Cards reflect luxury through shadow depth and clean typography. Gold accent used sparingly on details (hover states, premium icons, brand flourish).

---

**Design System**: OKLCH colors, Tailwind CSS, minimal custom utilities. Fonts via @font-face. Dark mode supported with adjusted chroma/lightness for jewel tone hierarchy.

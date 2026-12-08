# Design Direction: Bayu Sedana Personal Brand & Portfolio

Direction transcribed from BRD Section 6 (Visual Design System) and mapped to implementation tokens.

## Identity

- Brand: Bayu Sedana
- Positioning: Software Engineer · Product Thinker · AI Specialist
- Visual direction: Modern Editorial Tech
- Character: minimalist, professional, modern, editorial, technology-driven, clean, personal tech professional website (not a corporate website and not a CV template)
- Theme mode: light only (decided by owner)
- Language: English only (decided by owner)
- Dial: ENERGY 2 / RHYTHM 3 / MOTION 2

Design Read: Personal brand and portfolio landing page for clients, employers, institutions, and event organizers, in a Modern Editorial Tech style, dial ENERGY 2 / RHYTHM 3 / MOTION 2.

## Color Palette

| Role | Name | Hex | Token | Verified Contrast |
| --- | --- | --- | --- | --- |
| Primary text and dark anchor surface | Deep Navy | `#071D49` | `brand.navy` / `--navy` | 15.67:1 on paper, 16.39:1 on white |
| Primary accent | Royal Blue | `#0866C6` | `brand.royal` / `--royal` | 5.39:1 on paper, 5.64:1 on white |
| Highlight (on navy or decorative only) | Electric Blue | `#16A5F5` | `brand.electric` / `--electric` | 6.04:1 on navy (never text on light: 2.59:1) |
| Page background | Off White | `#F8FAFC` | `brand.paper` / `--paper` | Base canvas |
| Elevated surface | Pure White | `#FFFFFF` | `white` / `--surface` | Card and panel surfaces |
| Secondary text | Slate | `#64748B` / `#475569` | `slate-500` / `slate-600` | 4.55:1 (`slate-500`) and 7.24:1 (`slate-600`) on paper |

Usage rules:
- Use blue proportionally. Deep Navy surface appears in only two places: the AI expertise focal panel and the Contact section.
- Electric Blue is never used for text on white or off-white backgrounds.
- No multi-color gradients, radial glows, or background grids.

## Typography

- Display / headings: Space Grotesk (`font-display`, `--font-space-grotesk`)
- Body / UI: Inter (`font-sans`, `--font-inter`)
- Clear typographic hierarchy with oversized editorial display scaling for the hero name and section headings.

## Layout & Spacing

- Generous whitespace used structurally to separate sections and create pacing.
- Editorial asymmetric grids that vary composition between sections (RHYTHM 3).
- Large image compositions (hero portrait, featured project card, masonry activity gallery).
- Minimal hairline borders (`slate-200`) and modest corner radii (`rounded-md` / `rounded-xl`), avoiding uniform pill styling.
- Backdrop blur limited strictly to the sticky top navigation bar.

## Animation Philosophy

- Principle: Less but better (MOTION 2).
- Techniques with clear UX purpose: smooth anchor scrolling, subtle scroll reveal, gentle hero portrait parallax, continuous institutional logo marquee (pausing on hover/focus), restrained hover transitions, smooth gallery lightbox transitions.
- Full support for `prefers-reduced-motion` via CSS `motion-reduce` utilities and Framer Motion `MotionConfig reducedMotion="user"`.

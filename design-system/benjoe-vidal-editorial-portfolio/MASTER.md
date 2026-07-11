# Design System Master File — Editorial Portfolio

> **LOGIC:** Page overrides in `pages/` take precedence over this file.

---

**Project:** Benjoe Vidal Editorial Portfolio  
**Generated:** 2026-07-12  
**Category:** Personal editorial portfolio (not SaaS, agency, or product landing)

---

## Creative Direction

**Style blend:** Editorial Grid / Magazine + Swiss Modernism 2.0 + restrained Exaggerated Minimalism (selective oversized type only)

**Feel:** Personal, thoughtful, experienced, minimal, calm, technically credible

**Anti-identity:** No SaaS landing, dashboard metrics, bento product grids, conversion funnels, startup hero gradients, pricing layouts, fake social proof

---

## Color Palette (paper, ink, sustainability)

| Role | Hex | Token |
|------|-----|-------|
| Background | `#F6F3EE` | `--background` |
| Surface | `#FBF9F6` | `--surface` |
| Foreground | `#1C1917` | `--foreground` |
| Muted | `#57534E` | `--muted-foreground` |
| Primary accent (forest) | `#1B4332` | `--primary` |
| Supporting accent (muted blue) | `#3D5A80` | `--secondary` |
| Border | `#D6D3D1` | `--border` |
| Focus | `#1B4332` | `--focus-ring` |

Dark mode optional, understated — ink paper inverted, not neon.

Maximum one primary accent + one supporting accent. No saturated gradients.

---

## Typography

- **Display:** Newsreader (editorial, journal-like)
- **Body:** Public Sans (neutral UI/reading)
- **Meta:** Geist Mono (dates, roles, labels only)

Type carries identity. Large type is selective—not every heading.

Fluid scale:
- Hero statement: `clamp(2rem, 5vw, 3.75rem)`
- Section title: `clamp(1.5rem, 3vw, 2.25rem)`
- Body: `1.0625rem` / `1.7`
- Meta: `0.75rem` uppercase tracked

---

## Layout Principles

- Full-width project features with alternating compositions
- Two-column text / facts
- Index-style lists for archive, recognition, writing
- Section numbering (`01 — About`)
- Thin horizontal rules
- Near-zero border radius (0–2px)
- No card shadows; borders and whitespace only
- Work more prominent than tech stack

---

## Motion

Nearly invisible: underline transitions, soft reveals, 2% image scale.  
150–250ms. Respect `prefers-reduced-motion`. No counters, parallax, floating objects.

---

## Information Architecture

1. Minimal nav  
2. Editorial hero  
3. About / profile  
4. Selected work (+ archive)  
5. Experience narrative  
6. Technical practice  
7. Leadership essay  
8. Ventures  
9. Recognition  
10. Writing  
11. Contact  
12. Minimal footer  

---

## Forbidden Patterns

- Dashboard metric cards, bento dashboards, feature grids  
- Large filled CTA buttons / conversion banners  
- Pill clusters, logo clouds, trusted-by rows  
- Corporate jargon and sales language  
- Identical rounded project cards with heavy shadows  

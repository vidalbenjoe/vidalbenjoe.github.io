# Design System Master File

> **LOGIC:** When building a specific page, first check `design-system/pages/[page-name].md`.
> If that file exists, its rules **override** this Master file.
> If not, strictly follow the rules below.

---

**Project:** Benjoe Vidal Portfolio  
**Generated:** 2026-07-12  
**Category:** Editorial Technology Portfolio  
**Audience:** Technical Lead / EM hiring, architecture consulting, startups, sustainability-tech partners, StrataLabs clients

---

## Creative Direction

**Style blend:** Editorial minimalism + Soft UI Evolution + Bento information grouping + Trust & Authority credibility cues

**Feel:** Strategic, technically credible, modern, purpose-driven, premium but approachable

**Avoid:** Purple SaaS gradients, glassmorphism excess, neon cyberpunk, terminal clichés, floating blobs, skill-badge walls, fake metrics, stock-photo-heavy layouts, Inter/Roboto/Arial default stacks

---

## Color Palette (Light-first, optional dark)

| Role | Light Hex | Dark Hex | CSS Variable |
|------|-----------|----------|--------------|
| Background | `#F7F6F3` | `#0B1220` | `--background` |
| Surface | `#FFFFFF` | `#111827` | `--surface` |
| Surface elevated | `#FFFEFB` | `#1E293B` | `--surface-elevated` |
| Foreground | `#0F172A` | `#F1F5F9` | `--foreground` |
| Muted foreground | `#475569` | `#94A3B8` | `--muted-foreground` |
| Primary (deep teal) | `#0F766E` | `#14B8A6` | `--primary` |
| Primary foreground | `#F0FDFA` | `#042F2E` | `--primary-foreground` |
| Secondary (electric blue) | `#0369A1` | `#38BDF8` | `--secondary` |
| Accent (amber, sparingly) | `#D97706` | `#FBBF24` | `--accent` |
| Border | `#E2E8F0` | `#334155` | `--border` |
| Focus ring | `#0F766E` | `#2DD4BF` | `--focus-ring` |

**Notes:** Sustainability-inspired teal primary + restrained blue secondary. Warm off-white background. All text pairs must meet WCAG AA (4.5:1 body, 3:1 large).

---

## Typography

- **Display / headings:** Outfit (geometric modern sans)
- **Body / UI:** Work Sans (readable neutral sans)
- **Technical labels:** Geist Mono / system mono for metadata only
- **Mood:** geometric, modern, clean, contemporary, authoritative
- **Google Fonts:** [Outfit + Work Sans](https://fonts.google.com/share?selection.family=Outfit:wght@300;400;500;600;700|Work+Sans:wght@300;400;500;600;700)

**Type scale (fluid):**
- Display: `clamp(2.25rem, 4vw, 3.5rem)`
- H2: `clamp(1.75rem, 3vw, 2.5rem)`
- H3: `clamp(1.25rem, 2vw, 1.5rem)`
- Body: `1rem` / `1.625` line-height
- Small / meta: `0.875rem`

---

## Layout System

- **Max width:** `72rem` (max-w-6xl) for content; `80rem` for wide project grids
- **Grid:** 12-column mental model; bento spans for featured work
- **Section spacing:** `py-20` → `py-28` desktop
- **Gutter:** `px-6` mobile, `px-8` desktop
- **Radius:** `12px` surfaces, `8px` controls (not pill-heavy)
- **Elevation:** soft shadows only (`0 1px 2px` → `0 10px 24px` rgba)

---

## Motion

- Duration: `150–350ms`
- Easing: `cubic-bezier(0.22, 1, 0.36, 1)`
- Allowed: hero entrance, section reveal, card hover elevation, nav underline, link arrow, 2–3% image zoom, skill expand
- Forbidden: scroll hijacking, looping decorative motion, heavy parallax
- Always respect `prefers-reduced-motion: reduce`

---

## Page Structure (single landing)

1. Sticky nav + theme toggle + primary CTA  
2. Editorial hero + credibility strip  
3. Positioning / introduction (pillars)  
4. Expertise (outcome-oriented)  
5. Career impact timeline  
6. Featured work + archive  
7. Venture spotlight (Cirkulo+ / StrataLabs)  
8. Leadership principles  
9. Recognition  
10. Contact CTA  
11. Footer  

---

## Component Rules

- Semantic landmarks, skip link, visible focus rings
- Interactive targets ≥ 44×44px
- Lucide SVG icons only (no emoji icons)
- `cursor-pointer` on clickable elements
- Data-driven content in typed modules under `/data`
- Client components only for interactivity (nav, theme, expand, reveal)

---

## Anti-Patterns

- ❌ Generic purple/indigo gradients  
- ❌ “Visionary / ninja / rockstar” copy  
- ❌ Identical small project rectangles for every case  
- ❌ Fake logos, testimonials, or metrics  
- ❌ Dense multi-column layouts on mobile  
- ❌ Color-only state communication  

---

## Pre-Delivery Checklist

- [ ] No emojis as icons  
- [ ] Focus states visible  
- [ ] Reduced motion respected  
- [ ] Responsive: 320 / 375 / 768 / 1024 / 1280 / 1440  
- [ ] No horizontal overflow  
- [ ] Content facts preserved from prior site  
- [ ] SEO: metadata, OG, Person JSON-LD, sitemap, robots  

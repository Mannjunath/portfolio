# Design System & Tailwind CSS v4 Migration Guide

This document extracts every visual token, typographic rule, responsive breakpoint, accessibility behavior, and custom illustration pattern from the legacy `styles.css` and maps them directly to **Tailwind CSS v4**.

---

## 1. Color Tokens

### Core Brand & Surface Palette

| Legacy Variable / Hex | Semantic Tailwind v4 Token (`@theme`) | Value | Usage |
| --- | --- | --- | --- |
| `--bg` | `--color-surface` | `#f8f9fc` | Main page background, mobile menu surface |
| `--white` | `--color-white` (built-in) | `#ffffff` | Cards, secondary button, deployments card |
| `#edf0f6` | `--color-surface-alt` | `#edf0f6` | Expertise & Experience full-bleed bands, timeline dot halo |
| `--ink` | `--color-ink` | `#142030` | Primary text, headings, nav contact button |
| `--muted` | `--color-muted` | `#5c6676` | Secondary copy, metadata, footer text |
| `--blue` | `--color-brand` | `#264af2` | Brand mark, kickers, links hover, primary button, timeline dots |
| `#1835cd` | `--color-brand-hover` | `#1835cd` | Primary button hover |
| `#6f92ff` | `--color-focus-ring` | `#6f92ff` | `:focus-visible` outline (`3px`, offset `4px`) |
| `--line` | `--color-line` | `#dce1ea` | Borders, nav bottom line, card borders, facts dividers |
| `--navy` | `--color-navy` | `#111c36` | Hero illustration card, Contact CTA card |
| `#e9edff` | `--color-tint-blue` | `#e9edff` | About callout note background |
| `#eef1ff` | `--color-tint-icon` | `#eef1ff` | Expertise icon container background |
| `#223c8d` | `--color-brand-deep` | `#223c8d` | About callout note text |
| `#f2f4f8` | `--color-tag-bg` | `#f2f4f8` | Skill/tech tag pill background |
| `#e1e5ef` | `--color-tag-border` | `#e1e5ef` | Skill/tech tag pill border |
| `#46516a` | `--color-tag-text` | `#46516a` | Skill/tech tag pill text |
| `#c3cce8` | `--color-timeline-line` | `#c3cce8` | Career vertical timeline left border |

### Project Visual Accent Backdrops
- **CMS Page Builder**: `#dce4ff`
- **Sigma Portal**: `#cfe9e4` (sidebar `#174d48`)
- **Multi-site Commerce**: `#dce1f0` (primary node `#233c79`, connectors `#8b9dca`)
- **Storefronts & Modernization**: `#f3e5cf` (banner `#b17e43`)

---

## 2. Tailwind CSS v4 Entry Point (`app/assets/css/main.css`)

Tailwind CSS v4 uses CSS-first configuration via `@import "tailwindcss";` and `@theme` — no `tailwind.config.js` is needed.

```css
@import "tailwindcss";

@theme {
  /* Fonts */
  --font-sans: "Inter", -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
  --font-mono: ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace;

  /* Brand & Surface Colors */
  --color-surface: #f8f9fc;
  --color-surface-alt: #edf0f6;
  --color-ink: #142030;
  --color-muted: #5c6676;
  --color-brand: #264af2;
  --color-brand-hover: #1835cd;
  --color-brand-deep: #223c8d;
  --color-focus-ring: #6f92ff;
  --color-line: #dce1ea;
  --color-navy: #111c36;
  --color-tint-blue: #e9edff;
  --color-tint-icon: #eef1ff;
  --color-tag-bg: #f2f4f8;
  --color-tag-border: #e1e5ef;
  --color-tag-text: #46516a;
  --color-timeline-line: #c3cce8;

  /* Layout */
  --container-portfolio: 73.75rem; /* 1180px */
}

@layer base {
  html {
    scroll-behavior: smooth;
    scroll-padding-top: 88px;
  }

  body {
    background-color: var(--color-surface);
    color: var(--color-ink);
    font-family: var(--font-sans);
    line-height: 1.6;
  }

  a:focus-visible,
  button:focus-visible {
    outline: 3px solid var(--color-focus-ring);
    outline-offset: 4px;
  }
}

@media (prefers-reduced-motion: reduce) {
  html {
    scroll-behavior: auto;
  }

  *,
  *::before,
  *::after {
    transition: none !important;
  }
}
```

---

## 3. Typography Scale

| Element | Desktop Size | Weight | Tracking | Line Height | Tailwind v4 Equivalent |
| --- | --- | --- | --- | --- | --- |
| `h1` (Hero) | `clamp(3.5rem, 6vw, 5.45rem)` | `800` | `-0.081em` | `0.99` | `text-[clamp(3.5rem,6vw,5.45rem)] font-extrabold tracking-[-0.081em] leading-[0.99]` |
| `h2` (Sections) | `clamp(2.2rem, 4vw, 3.3rem)` | `780` | `-0.065em` | `1.13` | `text-[clamp(2.2rem,4vw,3.3rem)] font-[780] tracking-[-0.065em] leading-[1.13]` |
| `h3` (Cards/Roles) | `22px` | `700` | `-0.6px` | `1.25` | `text-[22px] font-bold tracking-[-0.6px] leading-[1.25]` |
| Eyebrow / Kicker | `13px` | `750` | `1.5px` | default | `text-[13px] font-[750] tracking-[1.5px] text-brand` |
| Hero Name | `22px` (`20px` mobile) | `650` | default | default | `text-[20px] md:text-[22px] font-[650]` |
| Body Intro / Copy | `17px` (`16px` mobile hero) | `400` | default | `1.7` / `1.6` | `text-[17px] leading-[1.7] text-muted` |
| Card Paragraph | `16px` | `400` | default | `1.6` | `text-base text-muted` |
| Tag Chip | `13px` | `550` | default | default | `text-[13px] font-[550] text-tag-text` |
| Facts Stat | `33px` (`27px` mobile) | `700` | `-1.3px` | `1.2` | `text-[27px] md:text-[33px] font-bold tracking-[-1.3px] leading-[1.2]` |

> **Critical Cascade Note from `styles.css` line 6**:
> - `.art-main` effective padding is `0 10px 90px` (overrides `14px 10px 90px`).
> - `.art-brand` effective font-size is `clamp(7rem, 15vw, 12rem)` on desktop/tablet and `9rem` on mobile (`<= 720px`), overriding the earlier `clamp(8rem, 16vw, 13rem)` and `10rem`.

---

## 4. Responsive Breakpoints Strategy

The legacy stylesheet uses two max-width breakpoints:
- **Tablet**: `@media (max-width: 950px)`
- **Mobile**: `@media (max-width: 720px)`

In Tailwind CSS v4 (mobile-first `min-width`), we have two clean choices:
1. **Recommended (Exact Parity)**: Define custom breakpoints in `@theme` or use standard Tailwind breakpoints aligned closely (`md` = `768px`, `lg` = `1024px`) — or explicitly add `--breakpoint-nav: 45.0625rem;` (`721px`) and `--breakpoint-tablet: 59.4375rem;` (`951px`) inside `@theme` so responsive transitions occur at the exact pixel widths of the original site.

| Viewport Range | Container Padding | Header Height | Hero Grid | Facts / About / Experience / Cards |
| --- | --- | --- | --- | --- |
| `<= 720px` (Mobile) | `22px` | `65px` (hamburger menu) | `1fr` | All 1-column; section `py-[52px]` |
| `721px – 950px` (Tablet) | `28px` | `78px` (inline links, `19px` gap) | `1.15fr 0.85fr` (`36px` gap) | 2-col cards & split grids (`40px` gap); section `py-[65px]` |
| `> 950px` (Desktop) | `40px` (max `1180px`) | `78px` (inline links, `30px` gap) | `1.15fr 0.85fr` (`64px` gap) | Full spacing (`70px` split gap); section `py-[86px]` |

---

## 5. Strategy for Bespoke CSS Visuals

Rather than converting intricate decorative pseudo-elements into unreadable arbitrary Tailwind classes, follow a **hybrid pragmatic rule**:

- **Use Tailwind v4 utilities** for all page layout, grids, spacing, typography, cards, buttons, tags, navigation, footer, and responsive layout shifts.
- **Use lightweight component `<style scoped>` CSS** (only where genuinely cleaner) for:
  1. `HeroIllustration.vue`: multi-layer `.art-grid` background (`linear-gradient` grid + `radial-gradient` glow) and tilted `.terminal` box-shadow styling.
  2. `MultiTenantVisual.vue`: `.connector-lines` tree connector (`::before` vertical stem + top/side borders).
  3. `TimelineItem.vue`: circular dot indicator (`::before` or absolute positioned `<span>` badge aligned to the `2px` timeline rail).

This keeps Vue templates clean and maintainable while keeping Tailwind v4 as the primary styling system.

---

## 6. Accessibility Parity Checklist

- [x] Skip link (`Skip to content` -> `#main`) hidden off-screen until `:focus`
- [x] Visible high-contrast focus ring (`3px solid #6f92ff`, `outline-offset: 4px`)
- [x] Landmark roles: `<header>`, `<nav aria-label="Main navigation">`, `<main id="main">`, `<footer>`
- [x] Mobile menu button manages `aria-expanded`, `aria-label` (`Open menu` / `Close menu`), `aria-controls="nav-links"`, and closes on `Escape` and link click
- [x] Decorative project mockups use `aria-hidden="true"`; hero art uses `aria-label="Frontend architecture illustration"`
- [x] External links include `target="_blank" rel="noopener noreferrer"`
- [x] Reduced motion media query disables smooth scroll and transitions

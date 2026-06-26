# Kolo360 design system

Kolo360 is an internal **360° feedback & performance-review tool** for HR
managers. This document is the working guide for building on-brand UI in this
codebase. The **source of truth** for the visual language lives in
[`docs/design-system/`](docs/design-system/) (extracted from `docs/design.zip`);
when in doubt, open the UI-kit HTML there and match it.

## The feel in one line

Quiet, warm, paper-like neutrals + one deep evergreen + an editorial serif
reserved for human-written report prose. Dense, hairline-separated UI; no
shadows except on overlays; no gradients; no emoji.

## How it's wired into this project

| Concern | Where | Notes |
|---|---|---|
| Raw design tokens | [`app/tokens.css`](app/tokens.css) | All colors, type scale, spacing, radii, motion as CSS variables (e.g. `--green`, `--ink`, `--text-body`). Components reference these directly. |
| Tailwind theme | [`app/globals.css`](app/globals.css) | A curated subset is mapped into Tailwind's `@theme` so utilities like `bg-paper`, `text-ink`, `text-ink-muted`, `border-line-soft`, `bg-accent`, `font-serif`, `rounded-md` are on-brand. |
| Fonts | [`app/layout.tsx`](app/layout.tsx) | Inter, Source Serif 4, JetBrains Mono loaded via `next/font/google`; exposed as `--font-inter` / `--font-source-serif` / `--font-jetbrains-mono`, which `--font-ui` / `--font-serif` / `--font-mono` resolve to. |
| Component primitives | [`components/ui/`](components/ui/) | 14 React/TSX primitives ported from the design system. Import from `@/components/ui`. |
| Live showcase | [`app/page.tsx`](app/page.tsx) | Renders the primitives end-to-end as an integration smoke test. |

Kolo360 is **light-only in v1** — tokens stay semantic, but there is no dark
mode (`color-scheme: light`).

## Visual foundations

### Color

A warm greyscale built on paper `#FAF9F6` (app bg) and white `#FFFFFF` (cards),
with text in near-black `#1A1A18` and muted `#5B5A55`. Borders are a graded
warm-grey ramp (`--line-faint → --line-soft → --line → --line-strong`). Exactly
**one** accent: deep evergreen `#2E5E4E` (`--green`) for primary buttons,
selection, active nav, progress fill, and the report's quote rule. Green text on
light tints uses `#1E6B41` (`--green-ink`). Status is low-chroma: amber, brick
red, neutral grey — always paired with a text label, never color alone. **No
gradients. No bluish-purple.**

### Type

Three families, strictly zoned:

- **Inter** (`--font-ui`) — all UI chrome and data. Small & dense (11–17px).
  Weights 400/500; 600 only for the `Kolo360` wordmark. No 700 bold in UI.
- **Source Serif 4** (`--font-serif`) — *only* report section headings (20px)
  and report body prose (17px / 1.75 line-height). The serif signals text
  written by/for a human.
- **JetBrains Mono** (`--font-mono`) — IDs, reviewer codes (`R2`), contacts
  (`@handle`), scale values, channel chips. 10–12px.

Use tabular numerals for all counts, scores, and dates (set globally on `body`).

### Spacing, shape, elevation

- ~4px base spacing (`--space-1 … --space-12`). UI is dense (4–16px gaps); the
  report is airy (24–44px).
- Two radii do almost everything: **6px** (`--radius-sm`, chips/small controls)
  and **8px** (`--radius-md`, cards/inputs/buttons/dialogs). Dots and avatars
  are full circles.
- **Borders, not shadows.** Surfaces separate by 1px hairline borders. Selection
  promotes to a 2px green border + green tint. Shadows appear only on floating
  layers (dialogs, toasts).
- Content widths: `--content-narrow` 640px (form/dialog), `--content-form` 760px
  (new cycle / editor / report column), `--content-wide` 1100px (lists/detail).

### Motion

Quick and functional: 120ms ease-out on hover/state changes; 250–300ms on
progress bars and section highlights. No bounce, spring, or decorative
animation. `prefers-reduced-motion` is respected globally.

### Iconography

Icons are **Lucide** (1.8px stroke, round caps/joins, `currentColor`), used
sparingly and inline as SVG strokes — never filled, never multicolor, 13–22px.
No icon font, no emoji. The only logo is the `Kolo360` wordmark in Inter 600.

## Content & voice

- Plain, calm, professional, slightly formal. No exclamation marks, no marketing
  adjectives, no hype.
- **Sentence case everywhere** — buttons (`New cycle`, `Launch cycle`), headings,
  dialog titles. The only ALL-CAPS is the small letter-spaced eyebrow/label
  treatment (`SUBJECT`, `REVIEWERS`) — use the `.label-eyebrow` class.
- Status words are lowercase single words: `collecting`, `done`, `draft`,
  `sent`, `responded`, `approved`, `declined`.
- Numbers/data are terse and tabular: `5/6 responded`, `4.1 / 5`, `13 days left`,
  `Jun 25`. Dates are `MMM D`.
- Lean on reassurance about confidentiality, stated plainly once where the user
  acts (e.g. "Approving locks the report. The raw dialogs stay private to HR.").

## Components

Import from the barrel: `import { Button, Card, StatusBadge } from "@/components/ui";`

| Component | Purpose |
|---|---|
| `Button` | `primary` (evergreen) / `secondary` (hairline) / `ghost` / `dashed` action button. |
| `Card` | White hairline-bordered surface; `interactive` hover, `selected` (2px green + tint). |
| `StatusBadge` | Low-chroma status pill with built-in `Status` → fill/ink mapping. |
| `Chip` | Small outlined tag for methodology / channel / audience; `mono` variant. |
| `Input` / `Textarea` / `Select` | Labelled form controls; `fill="paper"` inside white cards. |
| `Switch` | Compact 34×20 green on/off toggle. |
| `ScaleOption` | Full-width respondent scale answer (mono value + anchor label). |
| `NavItem` | Sidebar nav item with active green-tint state. |
| `Dialog` | Centered confirmation modal (scrim + card + right-aligned actions). |
| `Toast` | Transient bottom-right dark pill; caller controls the dismiss timer. |
| `ProgressBar` | 4px green progress / coverage bar (`value` 0–1). |
| `ScaleDots` | Signature five-dot score readout (filled = ink). |

Primitives use inline styles bound to the CSS token variables, so they render
correctly anywhere the tokens are in scope. Reach for the Tailwind token
utilities (e.g. `text-ink-muted`, `bg-paper`, `font-serif`) for layout and
one-off elements.

## Hard bans ("no clownery")

No gradients, glassmorphism, glow, or neon. No emoji. No illustration mascots,
confetti, or celebratory animation. No rainbow of saturated status colors. No
marketing heroes or decorative big typography on internal screens. No Title
Case. No dark mode in v1.

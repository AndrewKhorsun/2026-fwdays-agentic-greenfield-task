# AGENTS.md

Guidance for AI agents working in this repository.

## What this is

**Kolo360** — an internal 360° feedback & performance-review tool for HR
managers. An HR manager runs *cycles* (a review of one subject), invites
*reviewers* over web or Telegram, and once enough responses arrive an AI drafts
a structured **report** that the manager edits and approves. Respondents fill a
focused, mobile-friendly form.

## Stack

- **Next.js 16** (App Router) + **React 19** + **TypeScript** (strict).
- **Tailwind CSS v4** (CSS-first config via `@theme` in `app/globals.css`).
- **pnpm** for package management.
- Path alias: `@/*` → repo root (e.g. `@/components/ui`).

## Commands

```bash
pnpm dev      # local dev server
pnpm build    # production build (run before declaring work done)
pnpm lint     # eslint (eslint-config-next)
```

After substantive edits, run `pnpm lint` and `pnpm build`; fix anything you
introduce.

## Project layout

- `app/` — App Router routes, `layout.tsx` (fonts + metadata), `globals.css`
  (Tailwind theme + base styles), `tokens.css` (design tokens).
- `components/ui/` — design-system primitives (TSX). Import from `@/components/ui`.
- `docs/design-system/` — the design system reference (tokens, guidelines,
  component sources, full UI-kit HTML). Source of truth for the visual language.
- `DESIGN.md` — the working design guide. **Read it before building UI.**

## Design rules (non-negotiable)

This product has a deliberate, restrained visual language. Before touching UI,
read [`DESIGN.md`](DESIGN.md). The essentials:

- **Use the tokens.** Reference CSS variables from `app/tokens.css` (e.g.
  `var(--green)`, `var(--ink-muted)`) or the Tailwind token utilities
  (`bg-paper`, `text-ink`, `border-line-soft`, `bg-accent`, `font-serif`,
  `rounded-md`). Do not hardcode hex colors, ad-hoc font sizes, or random radii.
- **Reuse the primitives** in `components/ui/` before writing new markup.
- **One accent only:** deep evergreen `--green`. No second saturated color.
- **Borders, not shadows** on flat surfaces. Shadows only on dialogs/toasts.
- **Type zoning:** Inter for UI/data, Source Serif 4 *only* for report prose &
  headings, JetBrains Mono for IDs/codes/scores.
- **Sentence case** everywhere except the `.label-eyebrow` ALL-CAPS treatment.
- **Light-only (v1).** Keep tokens semantic; do not add dark-mode variants.
- **Hard bans:** no gradients, glassmorphism, glow, neon, emoji, mascots,
  confetti, celebratory animation, Title Case, or saturated status rainbows.
- Status is communicated with a muted tint **plus** a text label — never color
  alone. Use `StatusBadge`.
- Respect `prefers-reduced-motion` (handled globally); keep motion functional.

## Conventions

- Components that use event handlers / state are client components
  (`"use client"`); purely presentational ones (e.g. `StatusBadge`, `Chip`,
  `ProgressBar`, `ScaleDots`, `Toast`) stay server components.
- Keep copy plain, calm, and specific; error messages say what happened and what
  to do next.
- Don't add narration comments; comment only non-obvious intent.

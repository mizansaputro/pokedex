# DESIGN.md — Pokedex Design Direction

Premium, minimal, product-quality. The bar is **Linear / Vercel / Stripe / Raycast / Notion / Arc** — not a gaming site, dashboard template, or student project. Type color is an *accent*; the UI stays calm. Governed alongside [CLAUDE.md](CLAUDE.md) and the `frontend-ui-guardian` + `motion-design-reviewer` skills.

North star: a first-time user thinks **"this feels like a real product,"** not "this is a technical test."

---

## 1. Design System

**Principles**
- **Calm by default.** Neutral grayscale foundation; type colors used only as small accents (badges, a single stat glow).
- **Hierarchy through space & weight, not borders & shadows.** Generous whitespace, restrained 1px hairline borders, one elevation level.
- **Looks expensive without images.** Typography + spacing + alignment carry the design.
- **Motion is feedback, never decoration.** ≤400ms, reduced-motion aware.
- **One accent moment per surface.** A single Spotlight on the hero; a single glare on hover — never both at once.

**Foundations**
- **Grid:** 4px base unit. Spacing, radii, and type all align to the 4px scale.
- **Density:** comfortable, Linear-like. Page max-width `1200px`, gutters `24px` (mobile `16px`).
- **Elevation:** two surfaces (`bg` + `surface`) + one raised state on hover. No stacked shadows.
- **Borders:** `1px` hairline at low contrast (`border` token). Borders define structure; shadows only hint at lift.
- **Radius:** `lg (12px)` cards, `md (8px)` inputs/buttons, `full` for badges/pills.

---

## 2. Color Tokens

Semantic tokens (CSS variables) — never hardcode hex in components. Light + dark. **No pure black** in dark mode — use layered slate surfaces.

```css
/* Light */
:root {
  --bg:            #FAFAFA;  /* app background        */
  --surface:       #FFFFFF;  /* cards, panels         */
  --surface-2:     #F4F4F5;  /* nested / hover fill   */
  --border:        #E4E4E7;  /* hairlines             */
  --border-strong: #D4D4D8;
  --fg:            #18181B;  /* primary text          */
  --fg-muted:      #52525B;  /* secondary text        */
  --fg-subtle:     #A1A1AA;  /* tertiary / captions   */
  --accent:        #18181B;  /* neutral brand action  */
  --ring:          #3B82F6;  /* focus ring            */
}

/* Dark — layered slate, not black */
.dark {
  --bg:            #0A0A0B;  /* near-black, not #000  */
  --surface:       #131316;  /* raised surface        */
  --surface-2:     #1C1C20;  /* nested / hover        */
  --border:        #27272A;
  --border-strong: #3F3F46;
  --fg:            #FAFAFA;
  --fg-muted:      #A1A1AA;
  --fg-subtle:     #71717A;
  --accent:        #FAFAFA;
  --ring:          #60A5FA;
}
```

**Type accent palette** — used only for badges and a subtle per-type glow/gradient on the detail hero. Stored as a map, applied as accent, never as page background.

| Type | Accent | Type | Accent |
|---|---|---|---|
| fire | `#F08030` orange/red | ground | `#E0C068` |
| water | `#6390F0` blue/cyan | rock | `#B6A136` |
| grass | `#7AC74C` green | bug | `#A6B91A` |
| electric | `#F7D02C` yellow | ghost | `#735797` purple |
| ice | `#96D9D6` | dragon | `#6F35FC` indigo |
| fighting | `#C22E28` | dark | `#705746` |
| poison | `#A33EA1` | steel | `#B7B7CE` |
| flying | `#A98FF3` | fairy | `#D685AD` |
| psychic | `#F95587` | normal | `#A8A77A` |

Rule: type accent appears at ≤10% of any view (badge fill at low opacity, a thin top-border or radial glow on the detail hero). Text always uses neutral `--fg*`.

---

## 3. Typography Scale

Font: **Geist** (variable) for UI + **Geist Mono** for IDs and stats, shipped via the `geist` npm package — the most Vercel/Raycast-aligned pairing. Tabular numerals for Pokémon IDs and stats (`font-variant-numeric: tabular-nums`; Geist Mono is naturally tabular).

| Token | Size / Line | Weight | Use |
|---|---|---|---|
| `display` | 48 / 52 | 600, -0.02em | Hero title |
| `h1` | 32 / 38 | 600, -0.02em | Detail name |
| `h2` | 24 / 30 | 600, -0.01em | Section headers |
| `h3` | 18 / 26 | 600 | Card / subsection |
| `body` | 15 / 24 | 400 | Default text |
| `body-sm` | 13 / 20 | 400 | Secondary |
| `caption` | 12 / 16 | 500, +0.01em | Labels, badges (uppercase) |
| `mono` | 13 / 20 | 500 | IDs (`#0025`), stat values |

Hierarchy via **weight + color + space**, not size jumps alone. Muted secondary text (`--fg-muted`) does most of the hierarchy work.

---

## 4. Component Designs

**Button** — `md` radius, `36px` height, `--surface`/`--fg` neutral; primary is solid `--accent`, ghost is transparent w/ hover `--surface-2`. Hover 150ms scale `1.0→1.0` + bg shift (no bounce). Visible focus ring.

**PokemonCard** — `lg` radius, `--surface` fill, `1px --border`, no drop shadow at rest. Layout: artwork centered on `--surface-2` tint, `#0025` mono id top-left in `--fg-subtle`, name `h3`, type badges row. **Hover:** elevation to a single soft shadow + `translateY(-2px)` + Aceternity **Card Spotlight / Glare** (one, subtle). 200–250ms.

**TypeBadge** — `full` radius pill, `caption` uppercase, type accent at ~14% opacity fill + accent text. Small, never dominant.

**StatBar** — label (`body-sm` muted) + tabular value + a thin track (`--surface-2`) with an animated fill in a single accent. Fill animates width on mount via Framer (respect reduced-motion → no anim).

**Shared UI** (`components/ui/`): `Button`, `Card`, `Badge`, `Skeleton`, `EmptyState`, `ErrorState`, `LoadingState`, `PageHeader`, `Spotlight`. Reuse everywhere (DRY per `frontend-ui-guardian`).

**Filter (Animated Tabs / Select)** — type filter as Aceternity **Animated Tabs** on desktop (pill slides between types) or a clean select on mobile. Active type shows a subtle accent underline.

---

## 5. Page Wireframes

**List Page**
```
┌─────────────────────────────────────────────┐
│  Header: logo · nav · theme toggle            │  64px, sticky, hairline bottom
├─────────────────────────────────────────────┤
│                                               │
│   HERO  (Spotlight, ONE accent)               │  generous top space
│   "Pokédex"  display                          │
│   one-line muted subtitle  body               │
│                                               │
│   [ Search ............ ]  [ Type tabs ▸ ]    │  search + animated filter
│                                               │
├─────────────────────────────────────────────┤
│   ┌────┐ ┌────┐ ┌────┐ ┌────┐                 │  responsive grid
│   │card│ │card│ │card│ │card│   ...           │  staggered entrance
│   └────┘ └────┘ └────┘ └────┘                 │
│   … infinite scroll sentinel …                │  skeleton cards on load
└─────────────────────────────────────────────┘
```

**Detail Page** — product-profile feel; artwork is the focal point.
```
┌─────────────────────────────────────────────┐
│  ← Back                          theme toggle │
├──────────────────────┬──────────────────────┤
│                      │  #0025  mono subtle    │
│    HERO ARTWORK      │  Pikachu   h1          │  Text Generate Effect on name
│  (large, type-tinted │  [electric] [..] badges│
│   radial glow behind)│                        │
│                      │  Height · Weight  body │
│                      │  Abilities (chips)     │
├──────────────────────┴──────────────────────┤
│  Base Stats   h2                              │
│  HP    ▓▓▓▓▓▓░░░░  90                          │  animated stat bars
│  ATK   ▓▓▓▓▓▓▓░░░  104                         │
│  ...                                          │
└─────────────────────────────────────────────┘
```
Desktop: two-column (artwork left, info right). Mobile: artwork stacks on top, full-bleed-ish, info below.

---

## 6. TailwindCSS Recommendations

- **Tailwind v4** with `@theme` mapping the CSS variables above to tokens (`bg-surface`, `text-fg-muted`, `border-border`, `rounded-lg`). Single source of truth = the CSS vars; Tailwind just references them so dark mode flips automatically.
- `darkMode: 'class'`; toggle adds `.dark` on `<html>`. Persist preference; default to system.
- Map the type accents to a `data-type` attribute + CSS var (`--type-accent`) rather than 18 Tailwind color classes — keeps badges/glows driven by one variable.
- Extend spacing/radius to the 4px scale; set `fontFamily.sans` to Geist and `fontFamily.mono` to Geist Mono (from the `geist` package); enable the `tabular-nums` utility.
- Keep utility usage clean — extract repeated clusters into the `components/ui/` primitives (DRY), not `@apply` soup.
- Plugins: `@tailwindcss/forms` (filter/search), nothing heavy.

---

## 7. Responsive Layout Strategy

Mobile is **designed**, not shrunk. Breakpoints: `sm 640 · md 768 · lg 1024 · xl 1280`.

| | Mobile (<640) | Tablet (640–1024) | Desktop (>1024) |
|---|---|---|---|
| Grid | 2 cols | 3 cols | 4–5 cols, max 1200px |
| Hero | compact, smaller display, filter as select | medium | full display + spotlight |
| Filter | bottom-anchored select / sheet | inline tabs (scrollable) | full animated tabs |
| Detail | single column, artwork top | single col, wider | two columns |
| Targets | ≥44px touch | — | hover affordances |
| Header | logo + theme + filter trigger | full | full |

Mobile: no horizontal scroll (except intentional tab strip), generous tap spacing, sticky search, lighter motion.

---

## 8. Motion Strategy
Governed by `motion-design-reviewer`. Sparing, intentional, ≤400ms, `prefers-reduced-motion` honored globally via `MotionConfig`.

| Moment | Motion | Timing |
|---|---|---|
| Page load | fade + translateY(8px), staggered grid children (40ms stagger) | 200–250ms |
| Card hover | translateY(-2px) + soft shadow + spotlight/glare | 150–200ms |
| Route change | `AnimatePresence` crossfade/slide, context preserved | 250–300ms |
| Filter change | layout animation (`layout` prop) reflow, fade in/out | ≤300ms |
| Stat bars | width fill on mount | 250ms |
| Loading | skeleton pulse | 1200–1800ms |
| Detail name | Text Generate Effect (once) | brief |

No animation on long scrolling lists; GPU-friendly transforms only (`transform`/`opacity`), never animate `width/height/top/left` except the small stat-bar fill.

---

## 9. Accessibility Considerations
WCAG-minded, never sacrificed for aesthetics.
- Semantic HTML: `header`/`main`/`nav`, `ul`/`li` grid, one `h1` per page, ordered headings.
- All artwork has descriptive `alt` (Pokémon name); decorative glows are `aria-hidden`.
- Visible focus ring (`--ring`) on every interactive element; logical tab order; filter operable by keyboard.
- Contrast ≥ 4.5:1 for text in both themes (tokens chosen to pass); type color never the sole signal — always paired with the type label text.
- `prefers-reduced-motion: reduce` → disable entrance/stagger/glare, keep instant state changes; no flashing/seizure risks.
- Async state changes announced (`aria-live` on list/error/empty regions).

## 10. Visual Polish Recommendations
The details that read as "expensive":
- **Optical alignment & rhythm** — consistent 4px spacing; align card content to a baseline grid.
- **Hairlines over shadows** — 1px low-contrast borders; reserve a single soft shadow for hover lift only.
- **Tabular numbers** for IDs and stats so columns don't jitter.
- **One accent per surface** — a single Spotlight on the hero; a single glare on card hover. Never compete.
- **Micro-feedback** — subtle hover bg shift, focus ring, button press; nothing bouncy.
- **Skeletons mirror final layout** — same dimensions/spacing, no layout shift on load.
- **Empty/error with personality but restraint** — calm icon, one-line guidance, clear retry. Friendly, non-technical tone ("Couldn't load Pokémon. Retry").
- **Consistent corner radii, icon sizes (16/20px), and weight** across the app.
- **Dark mode parity** — verify glows/borders read well on layered slate; no muddy contrast.
- **Empty negative space is a feature** — resist filling it.

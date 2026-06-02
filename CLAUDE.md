# CLAUDE.md

Guidance for Claude Code (and humans) working in this repository. Read this before writing any code. These rules are binding — when in doubt, prefer the convention here over personal preference.

---

## Project Overview

**Pokedex** — a web app to browse Pokémon sourced from [PokeAPI](https://pokeapi.co/).

Core features:
1. Infinite, paginated list of Pokémon.
2. Detail view for a single Pokémon (stats, types, abilities, images).
3. Pokémon imagery (sprites / official artwork).
4. Client-side filtering by at least one attribute (primary: **type**).

Stack: **React + Vite + TypeScript**, **Tailwind CSS v4** (CSS-variable token system), **Geist + Geist Mono** typeface, TanStack Query for server state, REST against PokeAPI, **Framer Motion** + selected **Aceternity UI** components for premium motion, Vitest + React Testing Library + MSW for tests.

Motion is governed by the `motion-design-reviewer` skill: animations must support UX, stay within timing budgets (≤400ms), respect `prefers-reduced-motion`, and only use approved Aceternity components. Motion is an enhancement layer — it must never break layering, accessibility, or test determinism.

**Design direction is binding.** All UI must follow [DESIGN.md](DESIGN.md) — semantic color tokens (no hardcoded hex), the typography scale, neutral-foundation/type-accent color rule, layered dark mode (no pure black), the 4px spacing system, and "one accent per surface." The product bar is Linear/Vercel/Stripe/Raycast, not a gaming site.

This is a technical assessment. The graders care about: code cleanliness, application design, abstraction layers, tests, and that it runs locally with ≤5 setup steps. Optimize for **clarity and demonstrable engineering judgment**, not feature count.

---

## Architecture Rules

- **Feature-based architecture.** Group code by domain feature (`features/pokemon-list`, `features/pokemon-detail`), not by file type at the leaf level. Shared, cross-feature code lives in top-level `components/`, `hooks/`, `services/`, `utils/`.
- **Strict layering. Dependencies point downward only:**
  `UI (components/pages)` → `hooks` → `services` → `api client` → PokeAPI.
  A component must never call `fetch`/`axios` directly. A service must never import a React component.
- **The API client is the only module that knows about HTTP and base URLs.** Everything above it deals in domain types, never raw responses.
- **Services map API DTOs → domain models.** UI consumes domain models only. If PokeAPI changes shape, only the service layer changes.
- **No business logic in components.** Components render and dispatch events. Derive/transform data in hooks, selectors, or services.
- **Stores are for client/UI state only** (e.g. active filters, theme). Server data is owned by TanStack Query — do not duplicate it into a store.

---

## Coding Standards

- Prettier + ESLint are the source of truth for formatting. Do not hand-format against them.
- Names: `PascalCase` components/types, `camelCase` variables/functions, `useX` hooks, `SCREAMING_SNAKE_CASE` constants.
- One component per file. File name matches the default/primary export.
- Keep functions small and single-purpose. Extract when a function exceeds ~40 lines or grows a second responsibility.
- No dead code, no commented-out blocks, no `console.log` in committed code.
- Prefer named exports; reserve default exports for route/page components if the router needs them.
- Comments explain **why**, not **what**. Self-documenting names over comments.

---

## TypeScript Rules

- `strict: true`. No loosening compiler flags to make errors go away.
- **No `any`.** Use `unknown` + narrowing at boundaries. `any` requires an inline justification comment and is treated as tech debt.
- All exported functions and hooks have explicit return types.
- Domain types live in `src/types/` (or the feature's `types.ts`). Do not redefine the same shape in two places.
- Prefer `type` for unions/aliases, `interface` for object/domain models that may be extended.
- Use discriminated unions for loading/error/success states rather than loose booleans where it improves clarity.
- No non-null assertions (`!`) except where invariants are provably guaranteed and commented.

---

## React Rules

- Function components + hooks only. No class components.
- Components are pure: no side effects during render. Side effects go in `useEffect`/event handlers/query hooks.
- Keep prop interfaces explicit and minimal. Avoid prop drilling beyond 2 levels — lift to a hook/store/context.
- Lists must use stable, meaningful `key`s (Pokémon id/name), never array index.
- Memoize (`useMemo`/`useCallback`/`React.memo`) only with a measured reason; do not pre-optimize.
- Loading, empty, and error states are **mandatory** for every async view. No silent blank screens.
- Accessibility is not optional: semantic elements, `alt` on images, keyboard focus, ARIA only where semantics fall short.

---

## API Layer Rules

- Single configured API client (base URL, timeout, error normalization) in `src/services/apiClient.ts`.
- One service module per domain area (`pokemonService.ts`) exposing intention-revealing functions: `getPokemonPage`, `getPokemonByName`, `getTypes`.
- Services return **domain models**, never raw PokeAPI JSON. Mapping happens in the service.
- All network access goes through TanStack Query hooks (`useInfinitePokemon`, `usePokemonDetail`). Components never await services directly.
- Errors are normalized to a typed app error; query hooks surface `isError`/`error`. No swallowing errors silently.
- Respect PokeAPI: cache aggressively (it's static data), avoid redundant requests, paginate with `limit`/`offset`.

---

## Testing Rules

- Framework: **Vitest** + **React Testing Library** + **MSW** for network mocking.
- **Required coverage:** the service/mapping layer (pure logic) and at least one infinite-list and one filter integration test.
- Test behavior and public contracts, not implementation details. Query by role/text, not by test-id unless necessary.
- MSW handlers live in `src/tests/mocks/`. Never hit the real PokeAPI in tests.
- A feature is not done until its core logic has tests. Mapping functions must be unit-tested.
- Target: **≥80% on services/utils**, meaningful integration coverage on list + filter + detail.
- **Tests must not depend on animation timing.** Wrap the app under test in `MotionConfig reducedMotion="always"` (configured in `tests/setup.ts`) so Framer Motion `AnimatePresence` enter/exit transitions resolve instantly. Never `waitFor` on an animation duration — assert on resolved DOM state. This keeps list-append, filter, and route-transition tests deterministic.
- **Aceternity components stay presentational.** They are `components/ui/` wrappers with no data fetching or business logic, so they require no network mocking and don't affect the layered data-flow tests.

---

## Folder Structure Rules

```
src/
├── app/         # App root, providers (QueryClient, router), global setup
├── routes/      # Route/page components (thin; compose features)
├── components/  # Shared, presentational, feature-agnostic UI
├── features/    # Domain features (pokemon-list, pokemon-detail, filters)
├── services/    # API client + domain services + DTO→model mapping
├── hooks/       # Shared/cross-feature hooks
├── stores/      # Client/UI state (filters, theme) via Zustand
├── utils/       # Pure helpers (formatting, guards)
├── types/       # Shared domain types
└── tests/       # Test setup, MSW handlers, fixtures
```

- A feature folder owns its components, hooks, and types: `features/<name>/{components,hooks,types.ts,index.ts}`.
- Cross-feature reuse promotes code **up** to the shared folders — never import sideways between two feature internals.
- `index.ts` barrels define a feature's public surface; import features via their barrel.

---

## Git Commit Rules

- **Conventional Commits**: `type(scope): subject`. Types: `feat`, `fix`, `chore`, `test`, `docs`, `refactor`, `style`, `perf`, `ci`.
- **First commit = framework init only** (scaffold, no features).
- Imperative mood, ≤72-char subject, present tense ("add", not "added").
- One logical change per commit. Tests accompany or immediately follow the feature they cover.
- Never commit secrets, `node_modules`, or build output. `.gitignore` from the start.
- Branch from `main`; short-lived `feat/*`, `fix/*`, `chore/*` branches; squash-or-rebase to keep history linear and readable.

---

## Mandatory Skills

The following skills MUST be applied during implementation:

- `frontend-architect`
- `frontend-ui-guardian`
- `typescript-reviewer`
- `react-component-reviewer`
- `api-layer-reviewer`
- `test-writer`

No component may be considered complete unless `frontend-ui-guardian` passes all checks.

---

## Mandatory Design Review Skills

The following skills MUST be executed before approving UI work:

- `frontend-ui-guardian`
- `motion-design-reviewer`
- `accessibility-reviewer`
- `performance-reviewer`

No page or component may be considered complete until all mandatory review skills pass.

---

## Definition of Done

A change is **done** only when all of the following hold:

- [ ] TypeScript compiles with no errors (`tsc --noEmit`) and no new `any`.
- [ ] ESLint and Prettier pass with no warnings.
- [ ] Loading, empty, and error states are handled for any async UI.
- [ ] Network access goes through a service + query hook (no direct fetch in components).
- [ ] Relevant unit/integration tests added and the full suite passes.
- [ ] Images have `alt` text; interactive elements are keyboard-accessible.
- [ ] No console logs, dead code, or commented-out blocks.
- [ ] Commit follows Conventional Commits and contains one logical change.
- [ ] README still reflects reality (≤5 setup steps).

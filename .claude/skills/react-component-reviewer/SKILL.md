---
name: react-component-reviewer
description: Use when reviewing or writing a React component in this Pokedex to check it is pure, handles async states, uses stable keys, avoids prop drilling and premature memoization, and keeps business logic out of the render path.
---

# react-component-reviewer

## Purpose
Enforce the React Rules in CLAUDE.md at the component level so components stay presentational, predictable, and accessible.

## When to use
- Before committing any new or modified component.
- When a component starts holding data-fetching or transformation logic.
- When a list, form, or async view is involved.

## Instructions
1. Confirm it's a function component with hooks; no side effects during render.
2. Check the component renders and dispatches events only — data fetching lives in a query hook, transformation in a hook/selector/service.
3. Verify every async branch renders loading, empty, and error UI; never a silent blank.
4. Inspect lists: stable meaningful `key` (id/name), never index.
5. Check props: explicit typed interface, minimal, no drilling beyond ~2 levels.
6. Flag any `useMemo`/`useCallback`/`React.memo` lacking a measured justification.
7. Check accessibility: semantic tags, `alt` on images, keyboard reachable, labels on controls.
8. Ensure no `console.log`, dead code, or `any`.

## Checklist
- [ ] Pure render; effects only in `useEffect`/handlers.
- [ ] No fetch or business logic in the component.
- [ ] Loading, empty, error states present.
- [ ] Stable keys (not index).
- [ ] Props typed, minimal, no deep drilling.
- [ ] No unjustified memoization.
- [ ] `alt` text + keyboard accessibility.
- [ ] No console logs / dead code / `any`.

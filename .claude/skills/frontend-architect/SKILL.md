---
name: frontend-architect
description: Use when planning a new feature, module, or structural change in this React/TS Pokedex — to decide where code lives, how layers connect, and whether the design respects the feature-based architecture and downward-only dependency rule before any code is written.
---

# frontend-architect

## Purpose
Translate a requirement into a clean, layered, feature-based design before implementation. Prevents architectural drift (fetch-in-components, duplicated server state, sideways feature imports).

## When to use
- Starting any new feature or page.
- A change spans more than one layer (UI + hook + service).
- You're unsure where a file belongs.
- Reviewing whether a proposed design violates the layering or feature boundaries in CLAUDE.md.

## Instructions
1. Restate the requirement in one sentence and list the user-visible states (loading, empty, error, success).
2. Identify the **feature** it belongs to. If it's reused across features, it belongs in a shared top-level folder, not inside a feature.
3. Map the work onto the layers, top to bottom: `route/page → feature component → hook → service → apiClient`. Name the new/changed module at each layer.
4. Confirm dependency direction is downward-only and no feature imports another feature's internals (use barrels).
5. Decide state ownership: server data → TanStack Query; UI/filter state → Zustand store; ephemeral → local `useState`.
6. Define the domain types touched and where they live (`types/` vs feature `types.ts`).
7. List the tests this design implies (mapping unit test, hook/integration test).
8. Only then hand off to implementation.

## Checklist
- [ ] Belongs to a clearly named feature or justified shared folder.
- [ ] Every layer from UI to API is named; no layer skipped.
- [ ] No `fetch`/`axios` planned inside a component.
- [ ] Server state via TanStack Query, not duplicated into a store.
- [ ] No sideways feature-to-feature internal imports.
- [ ] Domain types have a single home.
- [ ] Loading / empty / error states accounted for.
- [ ] Implied tests identified.

---
name: api-layer-reviewer
description: Use when reviewing or writing data-access code in this Pokedex to ensure all HTTP goes through the single API client, services map DTOs to domain models, components never fetch directly, and PokeAPI is cached and paginated correctly.
---

# api-layer-reviewer

## Purpose
Protect the abstraction boundary between the app and PokeAPI so the UI depends on stable domain models, not on PokeAPI's response shape.

## When to use
- Adding or changing any network call.
- Reviewing a service, query hook, or apiClient change.
- When a component appears to fetch data directly.

## Instructions
1. Confirm there is exactly one configured API client (base URL, timeout, error normalization) and all requests go through it.
2. Verify services expose intention-revealing functions (`getPokemonPage`, `getPokemonByName`, `getTypes`) and return **domain models**, not raw JSON.
3. Check DTO→model mapping happens in the service; raw PokeAPI fields don't leak upward.
4. Confirm components/pages consume **query hooks** (TanStack Query), never call services with bare `await`.
5. Check errors are normalized to a typed app error and surfaced via `isError`/`error` — never swallowed.
6. Verify caching: static PokeAPI data uses long `staleTime`; pagination uses `limit`/`offset`; no redundant duplicate requests.
7. Ensure query keys are stable and descriptive.

## Checklist
- [ ] One API client; no scattered fetch/axios.
- [ ] Services return domain models, not DTOs.
- [ ] Mapping lives in the service layer.
- [ ] Components use query hooks, not direct service calls.
- [ ] Errors normalized and surfaced, not swallowed.
- [ ] Sensible cache/staleTime + paginated requests.
- [ ] Stable, descriptive query keys.

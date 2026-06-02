---
name: test-writer
description: Use when adding tests to this Pokedex — to write Vitest + React Testing Library + MSW tests that cover service mapping, the infinite list, the type filter, and detail view, testing behavior over implementation with no real network calls.
---

# test-writer

## Purpose
Produce tests that demonstrate correctness of the layers that matter (mapping logic, list, filter, detail) using the project's chosen stack, mocking PokeAPI with MSW.

## When to use
- After implementing a service, hook, or feature.
- When closing out a feature toward Definition of Done.
- When a bug is fixed (add a regression test).

## Instructions
1. Pick the right level: pure mapping/util → unit test; hook + component with data → integration test with MSW.
2. For services: assert DTO→domain mapping, pagination params, and error normalization. No real network.
3. For the list: render, assert first page items, simulate scroll/intersection, assert next page appends.
4. For the filter: select a type, assert the list narrows to matching Pokémon and empty-state shows when none match.
5. For detail: render with a mocked Pokémon, assert stats/types/image/`alt` render.
6. Use MSW handlers from `src/tests/mocks/`; add fixtures rather than inlining large JSON.
7. Query by role/text/label, not test-ids unless unavoidable.
8. Cover loading and error branches, not just the happy path.

## Checklist
- [ ] Mapping/util logic unit-tested.
- [ ] Infinite list append behavior covered.
- [ ] Type filter narrowing + empty state covered.
- [ ] Detail view rendering covered.
- [ ] All network mocked via MSW; no real PokeAPI calls.
- [ ] Behavior-focused queries (role/text), minimal test-ids.
- [ ] Loading + error branches tested.
- [ ] `services/utils` coverage ≥80%.

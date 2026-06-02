---
name: typescript-reviewer
description: Use when reviewing TypeScript in this Pokedex to enforce strict typing — no any, explicit return types on exported APIs, single-home domain types, safe boundary narrowing, and discriminated unions for state.
---

# typescript-reviewer

## Purpose
Keep the type system strict and the domain types authoritative, so the compiler catches contract breaks instead of runtime errors.

## When to use
- Reviewing any `.ts`/`.tsx` change.
- Adding or changing domain models, service signatures, or API DTOs.
- Whenever an `any`, `as`, or `!` appears.

## Instructions
1. Confirm `strict: true` assumptions hold; no compiler flags loosened.
2. Hunt for `any`. Replace with `unknown` + narrowing at boundaries, or a precise type. Any remaining `any` needs an inline justification.
3. Verify exported functions and hooks have explicit return types.
4. Check domain types are defined once (in `types/` or feature `types.ts`) and reused — no duplicate shapes.
5. At API boundaries, confirm raw responses are typed as DTOs and narrowed/mapped to domain models, not cast blindly with `as`.
6. Prefer discriminated unions over loose boolean combinations for state machines.
7. Flag non-null assertions (`!`) without a proven, commented invariant.
8. `interface` for extensible object models, `type` for unions/aliases.

## Checklist
- [ ] No unjustified `any`.
- [ ] Explicit return types on exported functions/hooks.
- [ ] Domain types have a single source of truth.
- [ ] Boundaries narrow `unknown`/DTOs rather than `as`-casting.
- [ ] Discriminated unions for multi-state logic.
- [ ] No unsafe `!` assertions.
- [ ] `tsc --noEmit` clean.

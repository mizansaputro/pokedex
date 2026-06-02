---
name: performance-reviewer
description: Use when reviewing this Pokedex for performance — caching of static PokeAPI data, avoiding redundant requests and over-fetching, image loading strategy, list rendering cost, and bundle/code-splitting decisions.
---

# performance-reviewer

## Purpose
Keep the app fast and the network usage respectful of PokeAPI, without premature micro-optimization.

## When to use
- Reviewing data fetching or list rendering.
- When the list feels slow, janky, or over-fetches.
- Before final polish / deployment.

## Instructions
1. Confirm static PokeAPI data uses a long `staleTime`/`gcTime` so navigation doesn't refetch.
2. Check for N+1 / waterfall requests; the list should paginate, not fetch every detail eagerly.
3. Verify pagination uses `limit`/`offset` and only loads the next page on demand (intersection observer or sentinel).
4. Images: use appropriate sizing, `loading="lazy"`, and a fallback for missing sprites.
5. Assess list rendering cost; if pages grow large, consider virtualization — but only with a measured reason.
6. Check memoization is justified, not reflexive.
7. Look at bundle: route-level code splitting for the detail page; avoid heavy deps for trivial needs.
8. Confirm no unnecessary re-renders from unstable props/context values.

## Checklist
- [ ] Static data cached with long staleTime; no needless refetch.
- [ ] No request waterfalls / N+1 detail fetches.
- [ ] On-demand pagination (limit/offset).
- [ ] Lazy images with fallback.
- [ ] List rendering cost acceptable; virtualization only if measured.
- [ ] Memoization justified.
- [ ] Reasonable bundle; detail route split.
- [ ] No avoidable re-renders.

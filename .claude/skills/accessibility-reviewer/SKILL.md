---
name: accessibility-reviewer
description: Use when reviewing UI in this Pokedex for accessibility — semantic HTML, image alt text, keyboard operability, focus management, color contrast, and correct ARIA on the list, filter, and detail views.
---

# accessibility-reviewer

## Purpose
Ensure the app is usable with a keyboard and screen reader, meeting the accessibility expectations in CLAUDE.md.

## When to use
- Reviewing any new or changed UI.
- After adding interactive controls (filter dropdown, links, infinite-scroll triggers).
- Before marking a feature done.

## Instructions
1. Check semantic structure: one `h1` per page, landmarks (`main`, `nav`), lists as `ul`/`li`.
2. Every Pokémon image has descriptive `alt` (e.g. the Pokémon name); decorative images use empty `alt`.
3. All interactive elements are real buttons/links/inputs (or have correct role) and are keyboard-reachable and operable (Enter/Space).
4. Focus is visible and managed — focus isn't lost when content loads or routes change.
5. Form controls (type filter) have associated labels.
6. Color is not the only signal; check contrast for text and type badges.
7. Use ARIA only to fill gaps native semantics can't; no redundant or conflicting roles.
8. Loading/empty/error states are announced (e.g. `aria-live`) where appropriate.

## Checklist
- [ ] Semantic landmarks and heading order correct.
- [ ] All images have appropriate `alt`.
- [ ] Interactive elements keyboard-operable.
- [ ] Visible, managed focus.
- [ ] Labels on form controls.
- [ ] Sufficient contrast; color not sole signal.
- [ ] ARIA used sparingly and correctly.
- [ ] Async state changes announced where needed.

---
name: motion-design-reviewer
description: Review and enforce premium motion design, animation quality, Framer Motion usage, Aceternity UI integration, responsiveness, performance, and UX consistency. Apply whenever creating or reviewing pages, layouts, cards, modals, drawers, hero sections, filters, lists, detail pages, or loading states.
---

# motion-design-reviewer

## Purpose
Review and enforce premium motion design, animation quality, Framer Motion usage, Aceternity UI integration, responsiveness, performance, and UX consistency.

Apply automatically whenever creating or reviewing:
- Pages
- Layouts
- Cards
- Modals
- Drawers
- Hero Sections
- Filters
- Lists
- Detail Pages
- Loading States

---

## Motion Philosophy
Animations must feel like **Linear, Vercel, Stripe, Raycast, Arc Browser**.

Avoid animations that feel like student portfolios, landing-page templates, overly decorative demos, or Dribbble experiments with poor usability.

Every animation must answer: **"Does this improve the user experience?"** If not, remove it.

---

## Core Principles

### Motion Supports UX
Animation exists to improve hierarchy, feedback, navigation, state transitions, and perceived performance. Never decoration for its own sake.

### Mandatory Motion Areas
- **Initial Page Load** — subtle entrance: fade in, fade + slight translateY, staggered reveal. Avoid large zoom, rotations, excessive delays.
- **Hover States** — slight scale, elevation change, soft glow, card spotlight. Avoid bounce, aggressive scaling, long animations.
- **Route Transitions** — Framer Motion `AnimatePresence`; preserve context, prevent abrupt navigation. Keep under 300ms.
- **Loading States** — skeletons, progressive loading, placeholder layouts. Avoid full-screen spinners and blocking interfaces.
- **Filter Transitions** — layout animation, fade, smooth repositioning. Avoid hard-refresh feel and jarring jumps.

---

## Aceternity UI Usage Rules
Allowed only when they improve UX.

**Approved:**
- Hero Sections: Spotlight, Aurora Background, Lamp Effect — use sparingly, only one hero animation per page.
- Cards: Card Spotlight, Glare Card — for Pokémon cards / premium interactions.
- Detail Pages: Text Generate Effect, Text Reveal Card — for names / featured info.
- Empty States: Sparkles — only if it supports the visual design.
- Filters: Animated Tabs — good for Pokémon type filters.

**Forbidden** (visual noise, complexity, little UX value here):
Hero Parallax, Background Beams, Globe, Infinite Moving Cards, Container Scroll Animation, Macbook Scroll, any heavy decorative component.

---

## Framer Motion Standards
Prefer: `AnimatePresence`, layout animations, motion div transitions, staggered children.
Avoid: complex timelines, multiple nested motion trees, excessive spring configs.

---

## Timing Guidelines
| Interaction | Duration |
|---|---|
| Hover | 150–200ms |
| Card Entrance | 200–250ms |
| Page Transition | 250–300ms |
| Modal | 250–300ms |
| Skeleton Pulse | 1200–1800ms |

**Never exceed 400ms** unless there is a strong UX reason.

---

## Accessibility Requirements
Animations must respect `prefers-reduced-motion`. Users must be able to use the app comfortably without motion-heavy experiences.
- [ ] Reduced motion supported
- [ ] No flashing effects
- [ ] No seizure-triggering effects
- [ ] No rapid movement

---

## Performance Requirements
Target **60fps** on modern devices.
- [ ] No unnecessary re-renders
- [ ] No expensive animation loops
- [ ] No animation on large lists
- [ ] GPU-friendly transforms preferred
- [ ] Avoid animating width/height when possible
- [ ] Avoid layout thrashing

---

## Responsive Motion
Animations must work consistently on mobile, tablet, desktop. Mobile must never receive heavier animation than desktop.

---

## When to use
- Creating or reviewing any page, layout, card, modal, drawer, hero, filter, list, detail page, or loading state.
- Before approving any UI that involves transitions or animation.

## Instructions
1. For each animation, confirm it improves UX (hierarchy/feedback/navigation/state/perceived-perf). Remove purely decorative motion.
2. Verify durations fall within the timing guidelines; flag anything over 400ms without justification.
3. Check Framer Motion usage is clean (AnimatePresence/layout/stagger), not nested timeline soup.
4. Validate any Aceternity component is on the approved list, justified, and that forbidden ones are absent.
5. Confirm `prefers-reduced-motion` is honored and no flashing/rapid movement.
6. Check performance: GPU-friendly transforms, no animating layout-affecting props, no animation on large lists.
7. Verify responsive parity and that mobile isn't heavier than desktop.
8. Only sign off when the Review Checklist and Definition of Done pass.

## Review Checklist
- [ ] Motion improves UX
- [ ] Animation duration is appropriate
- [ ] Framer Motion implementation is clean
- [ ] Aceternity usage is justified
- [ ] No excessive animation
- [ ] Responsive behavior verified
- [ ] Reduced motion supported
- [ ] Performance impact acceptable
- [ ] No layout shift
- [ ] Consistent with overall design language

## Definition of Done
A page or component is NOT complete until:
- Motion feels premium
- Motion feels intentional
- Motion supports UX
- Animation remains performant
- Accessibility requirements are met
- Responsive behavior is verified
- Aceternity components are used responsibly
- Framer Motion implementation remains maintainable

---
name: frontend-ui-guardian
description: Review and enforce production-ready frontend UX, UI states, responsive design, reusability, DRY principles, and consistency across the application. Invoke whenever creating or reviewing pages, components, forms, tables, lists, modals, drawers, cards, or dashboard widgets.
---

# frontend-ui-guardian

## Purpose
Ensure every frontend feature is production-ready, scalable, maintainable, and provides a complete user experience.

Invoke this skill whenever creating or reviewing:
- Pages
- Components
- Forms
- Tables
- Lists
- Modals
- Drawers
- Cards
- Dashboard widgets

---

## Core Principles

### 1. Always Handle All UI States
Every async feature MUST provide:

**Loading State** — never leave blank screens. Use skeletons, loading placeholders, progressive loading. Avoid infinite spinners and layout shifts.
- [ ] Loading state exists
- [ ] Layout remains stable
- [ ] Skeleton matches final content

**Error State** — every API request must handle failures.
- [ ] Error message displayed
- [ ] Retry action available
- [ ] User understands what happened

> Failed to load Pokémon data. `[Retry]`

**Empty State** — never display blank containers.
- [ ] Clear explanation
- [ ] User guidance
- [ ] Optional illustration/icon

> No Pokémon found. Try changing the filter.

**Success State** — user actions should provide feedback (toast, snackbar, success banner).
- [ ] User knows operation succeeded
- [ ] Feedback is visible but non-intrusive

### 2. Responsive First
Components must work on mobile, tablet, laptop, desktop.
- **Mobile:** no horizontal scrolling, touch-friendly targets, comfortable spacing
- **Tablet:** layout adapts naturally
- **Desktop:** content does not become excessively wide

### 3. DRY Principle
If logic appears more than once, extract a hook, utility, or shared component.
- Bad: `LoadingSpinner` duplicated in 5 pages.
- Good: shared `LoadingState` component.

### 4. Reusable UI Patterns
Prefer `components/ui/`: Button, Card, Badge, EmptyState, ErrorState, LoadingState, PageHeader. Avoid page-specific implementations when a shared pattern already exists.

### 5. Consistent UX
Loading, error, and empty states must look similar everywhere. Spacing and typography must be consistent. Avoid divergent button styles, loading indicators, or spacing systems per page.

### 6. Accessibility Basics
- [ ] Semantic HTML
- [ ] Labels on inputs
- [ ] Alt text on images
- [ ] Keyboard navigation
- [ ] Visible focus state

Never sacrifice accessibility for aesthetics.

### 7. Performance Awareness
Avoid unnecessary re-renders, large component trees, duplicate API calls. Prefer justified memoization, lazy-loaded images, virtualization when needed.

---

## When to use
- Creating any new page, component, or async view.
- Reviewing a component before it is considered complete.
- Any time a list, form, table, modal, drawer, card, or widget is added or changed.

## Instructions
1. Identify every async boundary in the feature and confirm all four states (loading, error, empty, success) are implemented.
2. Verify responsive behavior across mobile/tablet/desktop breakpoints.
3. Scan for duplicated logic/markup; extract shared hooks/utilities/components.
4. Confirm shared `components/ui/` patterns are reused, not re-implemented.
5. Check visual + interaction consistency against the rest of the app.
6. Run the accessibility basics checklist.
7. Check performance: no duplicate API calls, no avoidable re-renders, lazy images.
8. Only sign off when the Component Review Checklist and Definition of Done below are fully satisfied.

## Component Review Checklist
- [ ] Loading State
- [ ] Error State
- [ ] Empty State
- [ ] Success State
- [ ] Responsive Layout
- [ ] Accessibility
- [ ] Reusability
- [ ] DRY Compliance
- [ ] Consistent Styling
- [ ] Type Safety
- [ ] Clean Naming
- [ ] No Dead Code

## Definition of Done
A component or page is NOT complete until:
- All states are implemented
- Responsive behavior is verified
- Shared patterns are reused
- No duplicated logic exists
- UX remains consistent across the application
- Code is readable and maintainable
- Future developers can extend it easily

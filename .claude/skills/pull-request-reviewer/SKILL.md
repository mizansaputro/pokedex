---
name: pull-request-reviewer
description: Use when finalizing a commit or PR in this Pokedex to run a holistic gate — architecture, TypeScript, React, API layer, tests, accessibility, performance, commit hygiene, and the Definition of Done — before the change is considered shippable.
---

# pull-request-reviewer

## Purpose
A final, holistic gate that composes the specialist reviewers and verifies the change meets the Definition of Done in CLAUDE.md.

## When to use
- Before each commit that closes a feature.
- Before opening or merging a PR.
- When asked to "review" a change end to end.

## Instructions
1. Read the diff and summarize what changed and why in one paragraph.
2. Run the relevant specialist lenses: architecture (layering/feature boundaries), TypeScript (no `any`), React (states/keys/purity), API layer (no direct fetch, mapping), tests, accessibility, performance.
3. Verify tests exist for the change and the whole suite passes.
4. Check commit(s): Conventional Commits, one logical change, imperative subject, no secrets/build artifacts.
5. Confirm the README still reflects reality (≤5 setup steps) if behavior/setup changed.
6. List findings as blocking vs non-blocking, each with file:line and a concrete fix.
7. Give a clear verdict: approve, or request changes with the must-fix list.

## Checklist
- [ ] Change summarized; intent clear.
- [ ] Architecture/layering respected.
- [ ] TypeScript strict, no unjustified `any`.
- [ ] React states/keys/purity OK.
- [ ] API access via service + query hook; mapping present.
- [ ] Tests added; full suite green.
- [ ] Accessibility + performance sane.
- [ ] Commits clean and conventional; no secrets/artifacts.
- [ ] README accurate.
- [ ] Definition of Done satisfied; clear verdict given.

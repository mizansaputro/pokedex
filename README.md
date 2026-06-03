# Pokédex

A premium, production-quality Pokédex for browsing Pokémon from the [PokeAPI](https://pokeapi.co/) — infinite list, type filter, name search, and a detailed profile for every Pokémon.

🌐 **Live Demo:** https://pokedex-drab-ten-32.vercel.app/

## Overview

A React + TypeScript single-page app built to demonstrate clean, layered frontend architecture over a public REST API. The UI is insulated from PokeAPI's response shape by a dedicated service/mapping layer, so the rest of the app deals only in clean domain models.

## Features

* 🔄 **Infinite list** — smooth, paginated browsing of every Pokémon
* 🧪 **Filter by type** — animated type tabs (the type endpoint is paginated client-side)
* 🔎 **Search by name** — instant narrowing of the loaded set
* 📇 **Detail view** — artwork, types, height/weight, abilities and animated base stats
* 🌗 **Dark mode** — layered surfaces, persisted preference
* ♿ **Accessible & reduced-motion aware** — semantic HTML, keyboard support, honors `prefers-reduced-motion`

## Tech Stack

React · Vite · TypeScript · Tailwind CSS v4 · Geist · TanStack Query · Zustand · Framer Motion · Vitest · React Testing Library · MSW

## Architecture

Feature-based with strict, downward-only layering:

```text
UI (routes / features) → hooks (TanStack Query) → services + mappers → apiClient → PokeAPI
```

* **`services/`** is the only layer that knows about HTTP; it maps PokeAPI **DTOs → domain models**.
* **`features/`** are self-contained slices (`pokemon-list`, `pokemon-detail`, `pokemon-filter`).
* **`stores/`** hold UI state only (theme, active filter); server data lives in the query cache.

Full engineering standards live in [CLAUDE.md](./CLAUDE.md); the design system in [DESIGN.md](./DESIGN.md).

## Installation

```bash
git clone <repository-url>
cd pokedex
npm install
npm run dev          # http://localhost:5173
```

## Running Tests

```bash
npm test             # run the suite (Vitest + RTL + MSW)
npm run test:coverage
```

## Future Improvements

* Multi-attribute filtering (generation, ability) and combined filters
* List virtualization for very large result sets
* Persisted scroll position on back-navigation
* End-to-end tests (Playwright) and a CI workflow

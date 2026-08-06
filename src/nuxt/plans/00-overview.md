# PokéDebug - Chrome DevTools Training App

## Overview

Build an interactive Chrome DevTools debugging curriculum using a Pokemon-themed Nuxt app. Each lesson has Theory/Demo/Exercise tabs with hands-on debugging challenges.

**Data Sources:**
- PokeAPI (`https://pokeapi.co/api/v2/`) - Read-only Pokemon data
- json-server (local port 3001) - Teams and favorites CRUD

---

## Project Structure

```
src/nuxt/
├── app/
│   ├── pages/
│   │   ├── index.vue                    # Course overview landing
│   │   └── part-[id]/
│   │       ├── index.vue                # Part overview
│   │       └── [lesson].vue             # Lesson with tabs
│   ├── components/
│   │   ├── layout/                      # Header, Sidebar, Footer
│   │   ├── tabs/                        # LessonTabs, TheoryTab, DemoTab, ExerciseTab
│   │   ├── pokemon/                     # PokemonCard, PokemonList, PokemonSearch, etc.
│   │   ├── exercise/                    # ExerciseWrapper, HintSystem, SolutionReveal
│   │   └── ui/                          # BaseButton, BaseCard, LoadingSpinner
│   ├── services/                        # API service layer
│   │   ├── pokemon.ts                   # Pokemon API calls (useFetch for GET, $fetch for mutations)
│   │   ├── teams.ts                     # Team CRUD operations
│   │   └── favorites.ts                 # Favorites CRUD operations
│   ├── composables/
│   │   ├── team/                        # useTeam, useFavorites (use services internally)
│   │   └── exercise/                    # useBugToggle, useExerciseState
│   └── layouts/
│       ├── default.vue
│       └── lesson.vue
├── server/
│   └── api/
│       ├── pokemon/                     # PokeAPI proxy endpoints
│       ├── teams/                       # CRUD endpoints
│       └── favorites/                   # CRUD endpoints
├── types/
│   ├── pokemon.ts
│   ├── team.ts
│   └── exercise.ts
├── data/
│   ├── curriculum.ts                    # Curriculum structure
│   ├── db.json                          # json-server database
│   └── bugs/                            # Bug definitions per part
├── plans/                               # Implementation plans (this folder)
│   ├── 00-overview.md                   # This overview
│   ├── 01-foundation.md                 # Phase 1 details
│   ├── 02-data-layer.md                 # Phase 2 details
│   └── ...
└── CLAUDE.md                            # Project-specific AI rules
```

---

## Services Layer Pattern

**IMPORTANT**: All API calls must follow this pattern:

### GET Requests (use `useFetch`)
```typescript
// services/pokemon.ts
export function fetchPokemon(idOrName: string | number) {
  return useFetch(`/api/pokemon/${idOrName}`);
}

export function fetchPokemonList(limit = 20, offset = 0) {
  return useFetch('/api/pokemon', {
    query: { limit, offset }
  });
}
```

### Non-GET Requests (use `$fetch`)
```typescript
// services/teams.ts
export async function createTeam(name: string) {
  return $fetch('/api/teams', {
    method: 'POST',
    body: { name, pokemon: [] }
  });
}

export async function updateTeam(id: string, data: Partial<Team>) {
  return $fetch(`/api/teams/${id}`, {
    method: 'PUT',
    body: data
  });
}

export async function deleteTeam(id: string) {
  return $fetch(`/api/teams/${id}`, {
    method: 'DELETE'
  });
}
```

---

## Curriculum Structure (Hybrid Approach)

### Parts 1-7: Deep Coverage (3-5 lessons each)

| Part | Title | Pokemon Features |
|------|-------|-----------------|
| 1 | Sources Panel | Pokemon search, list loading, file navigation |
| 2 | Breakpoints | Type filter, stat calculation, DOM updates |
| 3 | Stepping | Damage calculator, evolution chain lookup |
| 4 | Call Stack | Fetch chain, team validation, async traces |
| 5 | Scope & Watch | Object inspection, stat modification |
| 6 | Console | Live expressions, utilities ($0, copy, table) |
| 7 | Exceptions | API errors, try-catch, stack traces |

### Parts 8-20: Light Coverage (1-2 lessons each)

| Part | Title | Pokemon Feature |
|------|-------|-----------------|
| 8 | XHR Breakpoints | PokeAPI request debugging |
| 9 | Event Breakpoints | Click/input handlers |
| 10 | Snippets | Batch Pokemon operations |
| 11 | Workspaces | Live style editing |
| 12 | Source Maps | TypeScript debugging |
| 13 | Blackboxing | Skip Vue internals |
| 14 | Performance | Slow list render |
| 15 | Memory | Cache leak detection |
| 16 | Vue DevTools | Component state |
| 17 | Async Debugging | Parallel fetches |
| 18 | SSR Debugging | Server-side rendering |
| 19 | Mobile | Responsive UI |
| 20 | Advanced | Combined techniques |

---

## Implementation Phases

### Phase 1: Foundation (01-foundation.md)
1. Create CLAUDE.md with project rules
2. Install dependencies (json-server, @vueuse/core, concurrently)
3. Set up project structure (directories)
4. Create type definitions (pokemon.ts, team.ts, exercise.ts)
5. Configure json-server with db.json

### Phase 2: Data Layer (02-data-layer.md)
6. Create services layer (pokemon.ts, teams.ts, favorites.ts)
7. Create composables that use services
8. Set up server API routes (proxy PokeAPI, CRUD for teams)

### Phase 3: Core Components (03-core-components.md)
9. Create UI components (BaseButton, BaseCard, LoadingSpinner)
10. Create Pokemon components (PokemonCard, PokemonList, PokemonSearch)
11. Create LessonTabs component with Theory/Demo/Exercise tabs
12. Create exercise components (ExerciseWrapper, HintSystem)

### Phase 4: Pages & Navigation (04-pages-navigation.md)
13. Create layouts (default, lesson)
14. Create landing page with course overview
15. Create part overview pages
16. Create dynamic lesson page with tab routing

### Phase 5: Content & Exercises - Parts 1-7 (05-content-exercises.md)
17. Define curriculum structure in data/curriculum.ts
18. Implement Part 1-7 lessons with theory, demos, and exercises

### Phase 6: Light Coverage - Parts 8-20 (06-light-coverage.md)
19. Add Parts 8-20 with 1-2 lessons each

---

## Dependencies to Add

```json
{
  "dependencies": {
    "@vueuse/core": "^14.0.0"
  },
  "devDependencies": {
    "json-server": "^1.0.0",
    "concurrently": "^9.0.0"
  }
}
```

---

## Dev Scripts

```json
{
  "scripts": {
    "dev": "concurrently \"nuxt dev\" \"json-server --watch data/db.json --port 3001\"",
    "dev:nuxt": "nuxt dev",
    "dev:db": "json-server --watch data/db.json --port 3001"
  }
}
```

---

## How to Use These Plans

1. Read this overview to understand the full project
2. Open each phase plan (01-foundation.md, 02-data-layer.md, etc.)
3. Follow the step-by-step instructions in each phase
4. Complete phases in order - each builds on the previous
5. Each plan includes exact file paths, code snippets, and validation steps

# Phase 1: Foundation

## Overview

Set up the project foundation: dependencies, directory structure, type definitions, and json-server configuration.

---

## Step 1: Install Dependencies

Run from `src/nuxt/` directory:

```bash
pnpm add @vueuse/core
pnpm add -D json-server concurrently
```

---

## Step 2: Update package.json Scripts

Add these scripts to `src/nuxt/package.json`:

```json
{
  "scripts": {
    "dev": "concurrently \"nuxt dev\" \"pnpm run dev:db\"",
    "dev:nuxt": "nuxt dev",
    "dev:db": "json-server --watch data/db.json --port 3001"
  }
}
```

---

## Step 3: Create Type Definitions

### File: `src/nuxt/types/pokemon.ts`

```typescript
export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  sprites: {
    front_default: string;
    front_shiny: string;
    other: {
      'official-artwork': {
        front_default: string;
      };
    };
  };
  types: PokemonType[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
}

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

export interface PokemonSpecies {
  id: number;
  name: string;
  evolution_chain: {
    url: string;
  };
  flavor_text_entries: FlavorTextEntry[];
}

export interface FlavorTextEntry {
  flavor_text: string;
  language: {
    name: string;
  };
  version: {
    name: string;
  };
}
```

### File: `src/nuxt/types/team.ts`

```typescript
export interface Team {
  id: string;
  name: string;
  pokemon: TeamPokemon[];
  createdAt: string;
  updatedAt: string;
}

export interface TeamPokemon {
  id: number;
  name: string;
  sprite: string;
  types: string[];
}

export interface Favorite {
  id: string;
  pokemonId: number;
  pokemonName: string;
  sprite: string;
  addedAt: string;
}

export interface CreateTeamInput {
  name: string;
}

export interface UpdateTeamInput {
  name?: string;
  pokemon?: TeamPokemon[];
}

export interface AddPokemonToTeamInput {
  teamId: string;
  pokemon: TeamPokemon;
}
```

### File: `src/nuxt/types/exercise.ts`

```typescript
export interface Exercise {
  id: string;
  partId: number;
  lessonId: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  objectives: string[];
  hints: ExerciseHint[];
  solution: ExerciseSolution;
  bugId?: string;
}

export interface ExerciseHint {
  id: string;
  order: number;
  text: string;
  revealAfterMinutes?: number;
}

export interface ExerciseSolution {
  explanation: string;
  steps: string[];
  codeSnippet?: string;
}

export interface ExerciseState {
  exerciseId: string;
  started: boolean;
  startedAt?: string;
  completed: boolean;
  completedAt?: string;
  hintsRevealed: string[];
  solutionRevealed: boolean;
}

export interface BugDefinition {
  id: string;
  partId: number;
  lessonId: string;
  name: string;
  description: string;
  affectedFile: string;
  buggyCode: string;
  fixedCode: string;
  enabled: boolean;
}

export interface Lesson {
  id: string;
  partId: number;
  slug: string;
  title: string;
  description: string;
  order: number;
  theoryContent: string;
  demoDescription: string;
  exercise: Exercise;
}

export interface Part {
  id: number;
  slug: string;
  title: string;
  description: string;
  icon: string;
  lessons: Lesson[];
  coverage: 'deep' | 'light';
}

export interface Curriculum {
  title: string;
  description: string;
  parts: Part[];
}
```

### File: `src/nuxt/types/index.ts`

```typescript
export * from './pokemon';
export * from './team';
export * from './exercise';
```

---

## Step 4: Configure json-server Database

### File: `src/nuxt/data/db.json`

```json
{
  "teams": [
    {
      "id": "team-1",
      "name": "Starter Squad",
      "pokemon": [
        {
          "id": 25,
          "name": "pikachu",
          "sprite": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
          "types": ["electric"]
        },
        {
          "id": 1,
          "name": "bulbasaur",
          "sprite": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/1.png",
          "types": ["grass", "poison"]
        }
      ],
      "createdAt": "2024-01-01T00:00:00.000Z",
      "updatedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "favorites": [
    {
      "id": "fav-1",
      "pokemonId": 25,
      "pokemonName": "pikachu",
      "sprite": "https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/25.png",
      "addedAt": "2024-01-01T00:00:00.000Z"
    }
  ],
  "exerciseStates": []
}
```

---

## Step 5: Verify nuxt.config.ts

No additional modules required. Lessons will be implemented as Vue files in the pages directory.

---

## Validation Checklist

After completing this phase, verify:

- [ ] `pnpm dev` starts both Nuxt and json-server
- [ ] json-server is accessible at `http://localhost:3001`
- [ ] `http://localhost:3001/teams` returns the sample team
- [ ] `http://localhost:3001/favorites` returns the sample favorite
- [ ] All type files have no TypeScript errors
- [ ] Directory structure matches the overview plan

---

## Directory Structure After Phase 1

```
src/nuxt/
├── data/
│   ├── db.json                 # json-server database
│   └── bugs/                   # (empty, for Phase 5)
├── types/
│   ├── index.ts
│   ├── pokemon.ts
│   ├── team.ts
│   └── exercise.ts
├── plans/
│   ├── 00-overview.md
│   ├── 01-foundation.md
│   └── ...
├── CLAUDE.md
└── package.json                # Updated with new scripts
```

---

## Next Phase

Proceed to **02-data-layer.md** to create the services and composables.

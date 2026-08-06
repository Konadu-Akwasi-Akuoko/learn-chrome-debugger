# Phase 2: Data Layer

## Overview

Create the services layer for API calls and composables for reactive state management.

**Key Pattern**: Services handle raw API calls, composables manage reactive state and business logic.

---

## Step 1: Create Pokemon Service

### File: `src/nuxt/app/services/pokemon.ts`

```typescript
import type { Pokemon, PokemonListResponse, PokemonSpecies } from '~/types';

const POKEAPI_BASE = 'https://pokeapi.co/api/v2';

/**
 * Fetch a single Pokemon by ID or name
 * Uses useFetch for SSR support and caching
 */
export function fetchPokemon(idOrName: string | number) {
  return useFetch<Pokemon>(`/api/pokemon/${idOrName}`);
}

/**
 * Fetch paginated list of Pokemon
 */
export function fetchPokemonList(limit = 20, offset = 0) {
  return useFetch<PokemonListResponse>('/api/pokemon', {
    query: { limit, offset }
  });
}

/**
 * Fetch Pokemon by type
 */
export function fetchPokemonByType(type: string) {
  return useFetch<{ pokemon: Array<{ pokemon: { name: string; url: string } }> }>(
    `/api/pokemon/types/${type}`
  );
}

/**
 * Fetch Pokemon species (for evolution chain, flavor text)
 */
export function fetchPokemonSpecies(idOrName: string | number) {
  return useFetch<PokemonSpecies>(`/api/pokemon/species/${idOrName}`);
}

/**
 * Search Pokemon by name (client-side filter on list)
 * This fetches all Pokemon names and filters
 */
export function searchPokemon(query: string, limit = 1000) {
  return useFetch<PokemonListResponse>('/api/pokemon', {
    query: { limit, offset: 0 },
    transform: (data) => ({
      ...data,
      results: data.results.filter((p) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      )
    })
  });
}
```

---

## Step 2: Create Teams Service

### File: `src/nuxt/app/services/teams.ts`

```typescript
import type { Team, CreateTeamInput, UpdateTeamInput, TeamPokemon } from '~/types';

const TEAMS_API = 'http://localhost:3001/teams';

/**
 * Fetch all teams
 */
export function fetchTeams() {
  return useFetch<Team[]>(TEAMS_API);
}

/**
 * Fetch a single team by ID
 */
export function fetchTeam(id: string) {
  return useFetch<Team>(`${TEAMS_API}/${id}`);
}

/**
 * Create a new team
 */
export async function createTeam(input: CreateTeamInput): Promise<Team> {
  const now = new Date().toISOString();
  return $fetch<Team>(TEAMS_API, {
    method: 'POST',
    body: {
      id: `team-${Date.now()}`,
      name: input.name,
      pokemon: [],
      createdAt: now,
      updatedAt: now
    }
  });
}

/**
 * Update an existing team
 */
export async function updateTeam(id: string, input: UpdateTeamInput): Promise<Team> {
  return $fetch<Team>(`${TEAMS_API}/${id}`, {
    method: 'PATCH',
    body: {
      ...input,
      updatedAt: new Date().toISOString()
    }
  });
}

/**
 * Delete a team
 */
export async function deleteTeam(id: string): Promise<void> {
  await $fetch(`${TEAMS_API}/${id}`, {
    method: 'DELETE'
  });
}

/**
 * Add a Pokemon to a team
 */
export async function addPokemonToTeam(teamId: string, pokemon: TeamPokemon): Promise<Team> {
  const team = await $fetch<Team>(`${TEAMS_API}/${teamId}`);

  if (team.pokemon.length >= 6) {
    throw new Error('Team is full (max 6 Pokemon)');
  }

  if (team.pokemon.some((p) => p.id === pokemon.id)) {
    throw new Error('Pokemon already in team');
  }

  return updateTeam(teamId, {
    pokemon: [...team.pokemon, pokemon]
  });
}

/**
 * Remove a Pokemon from a team
 */
export async function removePokemonFromTeam(teamId: string, pokemonId: number): Promise<Team> {
  const team = await $fetch<Team>(`${TEAMS_API}/${teamId}`);

  return updateTeam(teamId, {
    pokemon: team.pokemon.filter((p) => p.id !== pokemonId)
  });
}
```

---

## Step 3: Create Favorites Service

### File: `src/nuxt/app/services/favorites.ts`

```typescript
import type { Favorite } from '~/types';

const FAVORITES_API = 'http://localhost:3001/favorites';

/**
 * Fetch all favorites
 */
export function fetchFavorites() {
  return useFetch<Favorite[]>(FAVORITES_API);
}

/**
 * Check if a Pokemon is favorited
 */
export function fetchFavoriteByPokemonId(pokemonId: number) {
  return useFetch<Favorite[]>(`${FAVORITES_API}?pokemonId=${pokemonId}`);
}

/**
 * Add a Pokemon to favorites
 */
export async function addFavorite(
  pokemonId: number,
  pokemonName: string,
  sprite: string
): Promise<Favorite> {
  return $fetch<Favorite>(FAVORITES_API, {
    method: 'POST',
    body: {
      id: `fav-${Date.now()}`,
      pokemonId,
      pokemonName,
      sprite,
      addedAt: new Date().toISOString()
    }
  });
}

/**
 * Remove a Pokemon from favorites
 */
export async function removeFavorite(favoriteId: string): Promise<void> {
  await $fetch(`${FAVORITES_API}/${favoriteId}`, {
    method: 'DELETE'
  });
}

/**
 * Toggle favorite status
 */
export async function toggleFavorite(
  pokemonId: number,
  pokemonName: string,
  sprite: string
): Promise<{ isFavorite: boolean; favorite?: Favorite }> {
  const existing = await $fetch<Favorite[]>(`${FAVORITES_API}?pokemonId=${pokemonId}`);

  if (existing.length > 0) {
    await removeFavorite(existing[0].id);
    return { isFavorite: false };
  }

  const favorite = await addFavorite(pokemonId, pokemonName, sprite);
  return { isFavorite: true, favorite };
}
```

---

## Step 4: Create Team Composable

### File: `src/nuxt/app/composables/team/useTeam.ts`

```typescript
import type { Team, TeamPokemon, CreateTeamInput, UpdateTeamInput } from '~/types';
import {
  fetchTeams,
  fetchTeam,
  createTeam as createTeamService,
  updateTeam as updateTeamService,
  deleteTeam as deleteTeamService,
  addPokemonToTeam as addPokemonService,
  removePokemonFromTeam as removePokemonService
} from '~/services/teams';

export function useTeams() {
  const { data: teams, pending, error, refresh } = fetchTeams();

  return {
    teams,
    pending,
    error,
    refresh
  };
}

export function useTeam(id: string) {
  const { data: team, pending, error, refresh } = fetchTeam(id);

  const isLoading = ref(false);
  const operationError = ref<string | null>(null);

  async function update(input: UpdateTeamInput) {
    isLoading.value = true;
    operationError.value = null;
    try {
      await updateTeamService(id, input);
      await refresh();
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : 'Failed to update team';
      throw e;
    } finally {
      isLoading.value = false;
    }
  }

  async function addPokemon(pokemon: TeamPokemon) {
    isLoading.value = true;
    operationError.value = null;
    try {
      await addPokemonService(id, pokemon);
      await refresh();
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : 'Failed to add Pokemon';
      throw e;
    } finally {
      isLoading.value = false;
    }
  }

  async function removePokemon(pokemonId: number) {
    isLoading.value = true;
    operationError.value = null;
    try {
      await removePokemonService(id, pokemonId);
      await refresh();
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : 'Failed to remove Pokemon';
      throw e;
    } finally {
      isLoading.value = false;
    }
  }

  async function deleteTeam() {
    isLoading.value = true;
    operationError.value = null;
    try {
      await deleteTeamService(id);
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : 'Failed to delete team';
      throw e;
    } finally {
      isLoading.value = false;
    }
  }

  return {
    team,
    pending,
    error,
    operationError,
    isLoading,
    refresh,
    update,
    addPokemon,
    removePokemon,
    deleteTeam
  };
}

export function useCreateTeam() {
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  async function create(input: CreateTeamInput): Promise<Team> {
    isLoading.value = true;
    error.value = null;
    try {
      return await createTeamService(input);
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to create team';
      throw e;
    } finally {
      isLoading.value = false;
    }
  }

  return {
    create,
    isLoading,
    error
  };
}
```

---

## Step 5: Create Favorites Composable

### File: `src/nuxt/app/composables/team/useFavorites.ts`

```typescript
import type { Favorite } from '~/types';
import {
  fetchFavorites,
  toggleFavorite as toggleFavoriteService
} from '~/services/favorites';

export function useFavorites() {
  const { data: favorites, pending, error, refresh } = fetchFavorites();

  const isLoading = ref(false);
  const operationError = ref<string | null>(null);

  function isFavorite(pokemonId: number): boolean {
    return favorites.value?.some((f) => f.pokemonId === pokemonId) ?? false;
  }

  async function toggle(pokemonId: number, pokemonName: string, sprite: string) {
    isLoading.value = true;
    operationError.value = null;
    try {
      const result = await toggleFavoriteService(pokemonId, pokemonName, sprite);
      await refresh();
      return result;
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : 'Failed to toggle favorite';
      throw e;
    } finally {
      isLoading.value = false;
    }
  }

  return {
    favorites,
    pending,
    error,
    operationError,
    isLoading,
    refresh,
    isFavorite,
    toggle
  };
}
```

---

## Step 6: Create Exercise Composables

### File: `src/nuxt/app/composables/exercise/useBugToggle.ts`

```typescript
export function useBugToggle(exerciseId: string) {
  const storageKey = `bug-toggle-${exerciseId}`;
  const isBugEnabled = useState<boolean>(`bug-${exerciseId}`, () => {
    if (import.meta.client) {
      const stored = localStorage.getItem(storageKey);
      return stored ? JSON.parse(stored) : true;
    }
    return true;
  });

  function toggleBug() {
    isBugEnabled.value = !isBugEnabled.value;
    if (import.meta.client) {
      localStorage.setItem(storageKey, JSON.stringify(isBugEnabled.value));
    }
  }

  function enableBug() {
    isBugEnabled.value = true;
    if (import.meta.client) {
      localStorage.setItem(storageKey, 'true');
    }
  }

  function disableBug() {
    isBugEnabled.value = false;
    if (import.meta.client) {
      localStorage.setItem(storageKey, 'false');
    }
  }

  return {
    isBugEnabled: readonly(isBugEnabled),
    toggleBug,
    enableBug,
    disableBug
  };
}
```

### File: `src/nuxt/app/composables/exercise/useExerciseState.ts`

```typescript
import type { ExerciseState } from '~/types';

const EXERCISE_STATES_API = 'http://localhost:3001/exerciseStates';

export function useExerciseState(exerciseId: string) {
  const state = useState<ExerciseState | null>(`exercise-state-${exerciseId}`, () => null);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  async function loadState() {
    isLoading.value = true;
    error.value = null;
    try {
      const states = await $fetch<ExerciseState[]>(
        `${EXERCISE_STATES_API}?exerciseId=${exerciseId}`
      );
      state.value = states[0] ?? null;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to load exercise state';
    } finally {
      isLoading.value = false;
    }
  }

  async function startExercise() {
    if (state.value?.started) return;

    isLoading.value = true;
    error.value = null;
    try {
      const newState: ExerciseState = {
        exerciseId,
        started: true,
        startedAt: new Date().toISOString(),
        completed: false,
        hintsRevealed: [],
        solutionRevealed: false
      };

      if (state.value) {
        await $fetch(`${EXERCISE_STATES_API}/${exerciseId}`, {
          method: 'PATCH',
          body: newState
        });
      } else {
        await $fetch(EXERCISE_STATES_API, {
          method: 'POST',
          body: { id: exerciseId, ...newState }
        });
      }
      state.value = newState;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to start exercise';
    } finally {
      isLoading.value = false;
    }
  }

  async function completeExercise() {
    if (!state.value) return;

    isLoading.value = true;
    error.value = null;
    try {
      const updatedState = {
        ...state.value,
        completed: true,
        completedAt: new Date().toISOString()
      };
      await $fetch(`${EXERCISE_STATES_API}/${exerciseId}`, {
        method: 'PATCH',
        body: updatedState
      });
      state.value = updatedState;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to complete exercise';
    } finally {
      isLoading.value = false;
    }
  }

  async function revealHint(hintId: string) {
    if (!state.value || state.value.hintsRevealed.includes(hintId)) return;

    isLoading.value = true;
    error.value = null;
    try {
      const updatedState = {
        ...state.value,
        hintsRevealed: [...state.value.hintsRevealed, hintId]
      };
      await $fetch(`${EXERCISE_STATES_API}/${exerciseId}`, {
        method: 'PATCH',
        body: updatedState
      });
      state.value = updatedState;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to reveal hint';
    } finally {
      isLoading.value = false;
    }
  }

  async function revealSolution() {
    if (!state.value) return;

    isLoading.value = true;
    error.value = null;
    try {
      const updatedState = {
        ...state.value,
        solutionRevealed: true
      };
      await $fetch(`${EXERCISE_STATES_API}/${exerciseId}`, {
        method: 'PATCH',
        body: updatedState
      });
      state.value = updatedState;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to reveal solution';
    } finally {
      isLoading.value = false;
    }
  }

  async function resetExercise() {
    isLoading.value = true;
    error.value = null;
    try {
      if (state.value) {
        await $fetch(`${EXERCISE_STATES_API}/${exerciseId}`, {
          method: 'DELETE'
        });
      }
      state.value = null;
    } catch (e) {
      error.value = e instanceof Error ? e.message : 'Failed to reset exercise';
    } finally {
      isLoading.value = false;
    }
  }

  // Load state on mount
  onMounted(() => {
    loadState();
  });

  return {
    state: readonly(state),
    isLoading: readonly(isLoading),
    error: readonly(error),
    loadState,
    startExercise,
    completeExercise,
    revealHint,
    revealSolution,
    resetExercise
  };
}
```

---

## Step 7: Create Server API Routes

### File: `src/nuxt/server/api/pokemon/[id].get.ts`

```typescript
const POKEAPI_BASE = 'https://pokeapi.co/api/v2';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id');

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Pokemon ID or name is required'
    });
  }

  try {
    const pokemon = await $fetch(`${POKEAPI_BASE}/pokemon/${id}`);
    return pokemon;
  } catch (error) {
    throw createError({
      statusCode: 404,
      statusMessage: `Pokemon "${id}" not found`
    });
  }
});
```

### File: `src/nuxt/server/api/pokemon/index.get.ts`

```typescript
const POKEAPI_BASE = 'https://pokeapi.co/api/v2';

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const limit = Number(query.limit) || 20;
  const offset = Number(query.offset) || 0;

  try {
    const response = await $fetch(`${POKEAPI_BASE}/pokemon`, {
      query: { limit, offset }
    });
    return response;
  } catch (error) {
    throw createError({
      statusCode: 500,
      statusMessage: 'Failed to fetch Pokemon list'
    });
  }
});
```

### File: `src/nuxt/server/api/pokemon/types/[type].get.ts`

```typescript
const POKEAPI_BASE = 'https://pokeapi.co/api/v2';

export default defineEventHandler(async (event) => {
  const type = getRouterParam(event, 'type');

  if (!type) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Pokemon type is required'
    });
  }

  try {
    const response = await $fetch(`${POKEAPI_BASE}/type/${type}`);
    return response;
  } catch (error) {
    throw createError({
      statusCode: 404,
      statusMessage: `Type "${type}" not found`
    });
  }
});
```

### File: `src/nuxt/server/api/pokemon/species/[id].get.ts`

```typescript
const POKEAPI_BASE = 'https://pokeapi.co/api/v2';

export default defineEventHandler(async (event) => {
  const id = getRouterParam(event, 'id');

  if (!id) {
    throw createError({
      statusCode: 400,
      statusMessage: 'Pokemon ID or name is required'
    });
  }

  try {
    const species = await $fetch(`${POKEAPI_BASE}/pokemon-species/${id}`);
    return species;
  } catch (error) {
    throw createError({
      statusCode: 404,
      statusMessage: `Pokemon species "${id}" not found`
    });
  }
});
```

---

## Validation Checklist

After completing this phase, verify:

- [ ] `pnpm dev` starts without errors
- [ ] `/api/pokemon/1` returns Bulbasaur data
- [ ] `/api/pokemon?limit=5` returns 5 Pokemon
- [ ] `/api/pokemon/types/fire` returns fire-type Pokemon
- [ ] Services and composables have no TypeScript errors
- [ ] Teams CRUD operations work via json-server

---

## Directory Structure After Phase 2

```
src/nuxt/
├── app/
│   ├── services/
│   │   ├── pokemon.ts
│   │   ├── teams.ts
│   │   └── favorites.ts
│   └── composables/
│       ├── team/
│       │   ├── useTeam.ts
│       │   └── useFavorites.ts
│       └── exercise/
│           ├── useBugToggle.ts
│           └── useExerciseState.ts
├── server/
│   └── api/
│       └── pokemon/
│           ├── [id].get.ts
│           ├── index.get.ts
│           ├── species/
│           │   └── [id].get.ts
│           └── types/
│               └── [type].get.ts
└── ...
```

---

## Next Phase

Proceed to **03-core-components.md** to create UI and Pokemon components.

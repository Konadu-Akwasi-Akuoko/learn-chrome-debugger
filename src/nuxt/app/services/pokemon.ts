import type {
  Pokemon,
  PokemonListResponse,
  PokemonListItem,
  PokemonTypeResponse,
} from "../../types";

/**
 * Fetch a single Pokemon by ID or name
 */
export function fetchPokemon(id: string | number) {
  return useFetch<Pokemon>(`/api/pokemon/${id}`);
}

/**
 * Fetch a paginated list of Pokemon
 */
export function fetchPokemonList(options?: { limit?: number; offset?: number }) {
  const limit = options?.limit ?? 20;
  const offset = options?.offset ?? 0;

  return useFetch<PokemonListResponse>("/api/pokemon", {
    query: { limit, offset },
  });
}

/**
 * Fetch Pokemon by type
 */
export function fetchPokemonByType(type: string) {
  return useFetch<PokemonTypeResponse>(`/api/pokemon/types/${type}`);
}

/**
 * Search Pokemon by name (client-side filter on list)
 */
export function searchPokemon(query: string, limit = 100) {
  return useFetch<PokemonListResponse>("/api/pokemon", {
    query: { limit, offset: 0 },
    transform: (data: PokemonListResponse): PokemonListResponse => {
      const filtered = data.results.filter((p: PokemonListItem) =>
        p.name.toLowerCase().includes(query.toLowerCase())
      );
      return {
        ...data,
        results: filtered,
        count: filtered.length,
      };
    },
  });
}

/**
 * Fetch Pokemon species data (descriptions, habitat, etc.)
 */
export function fetchPokemonSpecies(id: string | number) {
  return useFetch(`/api/pokemon/species/${id}`);
}

import type { Favorite, CreateFavoriteInput } from "../../types";

const JSON_SERVER_URL = "http://localhost:3001";

/**
 * Fetch all favorites
 */
export function fetchFavorites() {
  return useFetch<Favorite[]>(`${JSON_SERVER_URL}/favorites`);
}

/**
 * Fetch a single favorite by ID
 */
export function fetchFavorite(id: string) {
  return useFetch<Favorite>(`${JSON_SERVER_URL}/favorites/${id}`);
}

/**
 * Add a Pokemon to favorites
 */
export async function addFavorite(input: CreateFavoriteInput): Promise<Favorite> {
  return $fetch<Favorite>(`${JSON_SERVER_URL}/favorites`, {
    method: "POST",
    body: {
      pokemonId: input.pokemonId,
      pokemonName: input.pokemonName,
      sprite: input.sprite,
      addedAt: new Date().toISOString(),
    },
  });
}

/**
 * Remove a favorite by ID
 */
export async function removeFavorite(id: string): Promise<void> {
  await $fetch(`${JSON_SERVER_URL}/favorites/${id}`, {
    method: "DELETE",
  });
}

/**
 * Remove a favorite by Pokemon ID
 */
export async function removeFavoriteByPokemonId(
  pokemonId: number
): Promise<void> {
  const favorites = await $fetch<Favorite[]>(
    `${JSON_SERVER_URL}/favorites?pokemonId=${pokemonId}`
  );

  const firstFavorite = favorites[0];
  if (firstFavorite) {
    await removeFavorite(firstFavorite.id);
  }
}

/**
 * Toggle favorite status for a Pokemon
 */
export async function toggleFavorite(
  input: CreateFavoriteInput
): Promise<{ isFavorite: boolean; favorite: Favorite | null }> {
  const favorites = await $fetch<Favorite[]>(
    `${JSON_SERVER_URL}/favorites?pokemonId=${input.pokemonId}`
  );

  const existingFavorite = favorites[0];
  if (existingFavorite) {
    await removeFavorite(existingFavorite.id);
    return { isFavorite: false, favorite: null };
  }

  const favorite = await addFavorite(input);
  return { isFavorite: true, favorite };
}

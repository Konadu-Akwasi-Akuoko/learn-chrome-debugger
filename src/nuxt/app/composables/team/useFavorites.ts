import type { Favorite, CreateFavoriteInput } from "../../../types";
import {
  fetchFavorites,
  addFavorite as addFavoriteService,
  removeFavorite as removeFavoriteService,
  removeFavoriteByPokemonId,
  toggleFavorite as toggleFavoriteService,
} from "../../services/favorites";

/**
 * Composable for managing favorites
 */
export function useFavorites() {
  const { data: favorites, pending, error, refresh } = fetchFavorites();
  const isLoading = ref(false);
  const operationError = ref<string | null>(null);

  function isFavorite(pokemonId: number): boolean {
    return favorites.value?.some((f) => f.pokemonId === pokemonId) ?? false;
  }

  function getFavorite(pokemonId: number): Favorite | undefined {
    return favorites.value?.find((f) => f.pokemonId === pokemonId);
  }

  async function add(input: CreateFavoriteInput): Promise<Favorite | null> {
    isLoading.value = true;
    operationError.value = null;

    try {
      const favorite = await addFavoriteService(input);
      await refresh();
      return favorite;
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : "Failed to add favorite";
      return null;
    } finally {
      isLoading.value = false;
    }
  }

  async function remove(id: string): Promise<boolean> {
    isLoading.value = true;
    operationError.value = null;

    try {
      await removeFavoriteService(id);
      await refresh();
      return true;
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : "Failed to remove favorite";
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  async function removeByPokemonId(pokemonId: number): Promise<boolean> {
    isLoading.value = true;
    operationError.value = null;

    try {
      await removeFavoriteByPokemonId(pokemonId);
      await refresh();
      return true;
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : "Failed to remove favorite";
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  async function toggle(input: CreateFavoriteInput): Promise<boolean> {
    isLoading.value = true;
    operationError.value = null;

    try {
      await toggleFavoriteService(input);
      await refresh();
      return true;
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : "Failed to toggle favorite";
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  const count = computed(() => favorites.value?.length ?? 0);

  return {
    favorites,
    pending,
    error,
    isLoading,
    operationError,
    refresh,
    isFavorite,
    getFavorite,
    add,
    remove,
    removeByPokemonId,
    toggle,
    count,
  };
}

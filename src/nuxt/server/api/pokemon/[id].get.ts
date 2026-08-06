import type { Pokemon } from "../../../types";

const POKEAPI_BASE = "https://pokeapi.co/api/v2";

export default defineCachedEventHandler(
  async (event): Promise<Pokemon> => {
    const id = getRouterParam(event, "id");

    if (!id) {
      throw createError({
        statusCode: 400,
        statusMessage: "Pokemon ID is required",
      });
    }

    const pokemon: Pokemon = await $fetch<Pokemon>(`${POKEAPI_BASE}/pokemon/${id}`);

    return pokemon;
  },
  {
    maxAge: 60 * 60, // Cache for 1 hour
    name: "pokemon-by-id",
    getKey: (event) => getRouterParam(event, "id") || "",
  }
);

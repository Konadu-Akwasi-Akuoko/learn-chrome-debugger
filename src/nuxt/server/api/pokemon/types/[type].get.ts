import type { PokemonTypeResponse } from "../../../../types";

const POKEAPI_BASE = "https://pokeapi.co/api/v2";

export default defineCachedEventHandler(
  async (event): Promise<PokemonTypeResponse> => {
    const type = getRouterParam(event, "type");

    if (!type) {
      throw createError({
        statusCode: 400,
        statusMessage: "Pokemon type is required",
      });
    }

    const response: PokemonTypeResponse = await $fetch<PokemonTypeResponse>(
      `${POKEAPI_BASE}/type/${type}`
    );

    return response;
  },
  {
    maxAge: 60 * 60 * 24, // Cache for 24 hours (types don't change often)
    name: "pokemon-by-type",
    getKey: (event) => getRouterParam(event, "type") || "",
  }
);

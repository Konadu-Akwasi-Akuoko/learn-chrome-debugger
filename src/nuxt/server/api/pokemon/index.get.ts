import type { PokemonListResponse } from "../../../types";

const POKEAPI_BASE = "https://pokeapi.co/api/v2";

export default defineCachedEventHandler(
  async (event): Promise<PokemonListResponse> => {
    const query = getQuery(event);
    const limit = Number(query.limit) || 20;
    const offset = Number(query.offset) || 0;

    const response: PokemonListResponse = await $fetch<PokemonListResponse>(
      `${POKEAPI_BASE}/pokemon`,
      {
        query: { limit, offset },
      }
    );

    return response;
  },
  {
    maxAge: 60 * 60,
    name: "pokemon-list",
    getKey: (event) => {
      const query = getQuery(event);
      return `${query.limit || 20}-${query.offset || 0}`;
    },
  }
);

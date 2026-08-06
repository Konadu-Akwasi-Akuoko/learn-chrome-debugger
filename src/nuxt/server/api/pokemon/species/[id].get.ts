const POKEAPI_BASE = "https://pokeapi.co/api/v2";

interface PokemonSpecies {
  id: number;
  name: string;
  flavor_text_entries: Array<{
    flavor_text: string;
    language: { name: string; url: string };
    version: { name: string; url: string };
  }>;
  genera: Array<{
    genus: string;
    language: { name: string; url: string };
  }>;
  evolution_chain: { url: string };
  habitat: { name: string; url: string } | null;
  is_legendary: boolean;
  is_mythical: boolean;
}

export default defineCachedEventHandler(
  async (event): Promise<PokemonSpecies> => {
    const id = getRouterParam(event, "id");

    if (!id) {
      throw createError({
        statusCode: 400,
        statusMessage: "Pokemon species ID is required",
      });
    }

    const species: PokemonSpecies = await $fetch<PokemonSpecies>(
      `${POKEAPI_BASE}/pokemon-species/${id}`
    );

    return species;
  },
  {
    maxAge: 60 * 60 * 24,
    name: "pokemon-species",
    getKey: (event) => getRouterParam(event, "id") || "",
  }
);

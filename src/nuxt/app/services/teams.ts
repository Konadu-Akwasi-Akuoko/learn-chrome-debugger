import type {
  Team,
  CreateTeamInput,
  UpdateTeamInput,
  TeamPokemon,
} from "../../types";

const JSON_SERVER_URL = "http://localhost:3001";

/**
 * Fetch all teams
 */
export function fetchTeams() {
  return useFetch<Team[]>(`${JSON_SERVER_URL}/teams`);
}

/**
 * Fetch a single team by ID
 */
export function fetchTeam(id: string) {
  return useFetch<Team>(`${JSON_SERVER_URL}/teams/${id}`);
}

/**
 * Create a new team
 */
export async function createTeam(input: CreateTeamInput): Promise<Team> {
  const now = new Date().toISOString();
  return $fetch<Team>(`${JSON_SERVER_URL}/teams`, {
    method: "POST",
    body: {
      name: input.name,
      pokemon: input.pokemon ?? [],
      createdAt: now,
      updatedAt: now,
    },
  });
}

/**
 * Update an existing team
 */
export async function updateTeam(
  id: string,
  input: UpdateTeamInput
): Promise<Team> {
  return $fetch<Team>(`${JSON_SERVER_URL}/teams/${id}`, {
    method: "PATCH",
    body: {
      ...input,
      updatedAt: new Date().toISOString(),
    },
  });
}

/**
 * Delete a team
 */
export async function deleteTeam(id: string): Promise<void> {
  await $fetch(`${JSON_SERVER_URL}/teams/${id}`, {
    method: "DELETE",
  });
}

/**
 * Add a Pokemon to a team
 */
export async function addPokemonToTeam(
  teamId: string,
  pokemon: TeamPokemon
): Promise<Team> {
  const team = await $fetch<Team>(`${JSON_SERVER_URL}/teams/${teamId}`);

  if (team.pokemon.length >= 6) {
    throw new Error("Team cannot have more than 6 Pokemon");
  }

  if (team.pokemon.some((p: TeamPokemon) => p.id === pokemon.id)) {
    throw new Error("Pokemon is already on this team");
  }

  return $fetch<Team>(`${JSON_SERVER_URL}/teams/${teamId}`, {
    method: "PATCH",
    body: {
      pokemon: [...team.pokemon, pokemon],
      updatedAt: new Date().toISOString(),
    },
  });
}

/**
 * Remove a Pokemon from a team
 */
export async function removePokemonFromTeam(
  teamId: string,
  pokemonId: number
): Promise<Team> {
  const team = await $fetch<Team>(`${JSON_SERVER_URL}/teams/${teamId}`);

  return $fetch<Team>(`${JSON_SERVER_URL}/teams/${teamId}`, {
    method: "PATCH",
    body: {
      pokemon: team.pokemon.filter((p: TeamPokemon) => p.id !== pokemonId),
      updatedAt: new Date().toISOString(),
    },
  });
}

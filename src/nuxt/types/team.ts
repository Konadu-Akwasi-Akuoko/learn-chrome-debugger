/**
 * Team and favorites type definitions for local CRUD operations
 */

export interface TeamPokemon {
  id: number;
  name: string;
  sprite: string;
  types: string[];
}

export interface Team {
  id: string;
  name: string;
  pokemon: TeamPokemon[];
  createdAt: string;
  updatedAt: string;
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
  pokemon?: TeamPokemon[];
}

export interface UpdateTeamInput {
  name?: string;
  pokemon?: TeamPokemon[];
}

export interface AddPokemonToTeamInput {
  teamId: string;
  pokemon: TeamPokemon;
}

export interface RemovePokemonFromTeamInput {
  teamId: string;
  pokemonId: number;
}

export interface CreateFavoriteInput {
  pokemonId: number;
  pokemonName: string;
  sprite: string;
}

import type { Team, CreateTeamInput, UpdateTeamInput, TeamPokemon } from "../../../types";
import {
  fetchTeams,
  fetchTeam,
  createTeam as createTeamService,
  updateTeam as updateTeamService,
  deleteTeam as deleteTeamService,
  addPokemonToTeam as addPokemonService,
  removePokemonFromTeam as removePokemonService,
} from "../../services/teams";

/**
 * Composable for managing all teams
 */
export function useTeams() {
  const { data: teams, pending, error, refresh } = fetchTeams();
  const isLoading = ref(false);
  const operationError = ref<string | null>(null);

  async function create(input: CreateTeamInput): Promise<Team | null> {
    isLoading.value = true;
    operationError.value = null;

    try {
      const team = await createTeamService(input);
      await refresh();
      return team;
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : "Failed to create team";
      return null;
    } finally {
      isLoading.value = false;
    }
  }

  async function remove(id: string): Promise<boolean> {
    isLoading.value = true;
    operationError.value = null;

    try {
      await deleteTeamService(id);
      await refresh();
      return true;
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : "Failed to delete team";
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  return {
    teams,
    pending,
    error,
    isLoading,
    operationError,
    refresh,
    create,
    remove,
  };
}

/**
 * Composable for managing a single team
 */
export function useTeam(id: string) {
  const { data: team, pending, error, refresh } = fetchTeam(id);
  const isLoading = ref(false);
  const operationError = ref<string | null>(null);

  async function update(input: UpdateTeamInput): Promise<boolean> {
    isLoading.value = true;
    operationError.value = null;

    try {
      await updateTeamService(id, input);
      await refresh();
      return true;
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : "Failed to update team";
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  async function addPokemon(pokemon: TeamPokemon): Promise<boolean> {
    isLoading.value = true;
    operationError.value = null;

    try {
      await addPokemonService(id, pokemon);
      await refresh();
      return true;
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : "Failed to add Pokemon";
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  async function removePokemon(pokemonId: number): Promise<boolean> {
    isLoading.value = true;
    operationError.value = null;

    try {
      await removePokemonService(id, pokemonId);
      await refresh();
      return true;
    } catch (e) {
      operationError.value = e instanceof Error ? e.message : "Failed to remove Pokemon";
      return false;
    } finally {
      isLoading.value = false;
    }
  }

  const pokemonCount = computed(() => team.value?.pokemon.length ?? 0);
  const isFull = computed(() => pokemonCount.value >= 6);
  const isEmpty = computed(() => pokemonCount.value === 0);

  return {
    team,
    pending,
    error,
    isLoading,
    operationError,
    refresh,
    update,
    addPokemon,
    removePokemon,
    pokemonCount,
    isFull,
    isEmpty,
  };
}

/**
 * Composable for creating a new team with local state
 */
export function useCreateTeam() {
  const name = ref("");
  const pokemon = ref<TeamPokemon[]>([]);
  const isLoading = ref(false);
  const error = ref<string | null>(null);

  function addPokemon(p: TeamPokemon) {
    if (pokemon.value.length >= 6) {
      error.value = "Team cannot have more than 6 Pokemon";
      return false;
    }
    if (pokemon.value.some((existing: TeamPokemon) => existing.id === p.id)) {
      error.value = "Pokemon is already on this team";
      return false;
    }
    pokemon.value.push(p);
    return true;
  }

  function removePokemon(pokemonId: number) {
    pokemon.value = pokemon.value.filter((p: TeamPokemon) => p.id !== pokemonId);
  }

  async function save(): Promise<Team | null> {
    if (!name.value.trim()) {
      error.value = "Team name is required";
      return null;
    }

    isLoading.value = true;
    error.value = null;

    try {
      const team = await createTeamService({
        name: name.value.trim(),
        pokemon: pokemon.value,
      });
      reset();
      return team;
    } catch (e) {
      error.value = e instanceof Error ? e.message : "Failed to create team";
      return null;
    } finally {
      isLoading.value = false;
    }
  }

  function reset() {
    name.value = "";
    pokemon.value = [];
    error.value = null;
  }

  const isValid = computed(() => name.value.trim().length > 0);
  const pokemonCount = computed(() => pokemon.value.length);
  const isFull = computed(() => pokemonCount.value >= 6);

  return {
    name,
    pokemon,
    isLoading,
    error,
    addPokemon,
    removePokemon,
    save,
    reset,
    isValid,
    pokemonCount,
    isFull,
  };
}

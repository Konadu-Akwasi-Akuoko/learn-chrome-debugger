<script setup lang="ts">
import type { Pokemon } from '../../../types/pokemon';
import type { TeamPokemon } from '../../../types/team';

type PokemonData = Pokemon | TeamPokemon;

interface Props {
  pokemon: PokemonData[];
  loading?: boolean;
  hasMore?: boolean;
  favorites?: number[];
  showActions?: boolean;
  emptyMessage?: string;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false,
  hasMore: false,
  favorites: () => [],
  showActions: true,
  emptyMessage: 'No Pokemon found',
});

const emit = defineEmits<{
  loadMore: [];
  favorite: [pokemon: PokemonData];
  addToTeam: [pokemon: PokemonData];
}>();

function isFavorite(pokemonId: number): boolean {
  return props.favorites.includes(pokemonId);
}
</script>

<template>
  <div>
    <div
      v-if="pokemon.length > 0"
      class="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4"
    >
      <PokemonPokemonCard
        v-for="p in pokemon"
        :key="p.id"
        :pokemon="p"
        :is-favorite="isFavorite(p.id)"
        :show-actions="showActions"
        @favorite="emit('favorite', $event)"
        @add-to-team="emit('addToTeam', $event)"
      />
    </div>

    <div
      v-else-if="!loading"
      class="text-center py-12 text-gray-500"
    >
      {{ emptyMessage }}
    </div>

    <div
      v-if="loading"
      class="flex justify-center py-8"
    >
      <UiLoadingSpinner size="lg" />
    </div>

    <div
      v-if="hasMore && !loading && pokemon.length > 0"
      class="flex justify-center mt-6"
    >
      <UiBaseButton
        variant="outline"
        @click="emit('loadMore')"
      >
        Load More
      </UiBaseButton>
    </div>
  </div>
</template>

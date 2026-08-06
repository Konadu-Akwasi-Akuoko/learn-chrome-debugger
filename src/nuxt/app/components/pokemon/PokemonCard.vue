<script setup lang="ts">
import type { Pokemon } from '../../../types/pokemon';
import type { TeamPokemon } from '../../../types/team';

type PokemonData = Pokemon | TeamPokemon;

interface Props {
  pokemon: PokemonData;
  isFavorite?: boolean;
  showActions?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  isFavorite: false,
  showActions: true,
});

const emit = defineEmits<{
  favorite: [pokemon: PokemonData];
  addToTeam: [pokemon: PokemonData];
}>();

function isFullPokemon(pokemon: PokemonData): pokemon is Pokemon {
  return 'sprites' in pokemon && 'stats' in pokemon;
}

const spriteUrl = computed(() => {
  if (isFullPokemon(props.pokemon)) {
    return (
      props.pokemon.sprites.other?.['official-artwork']?.front_default ??
      props.pokemon.sprites.front_default ??
      ''
    );
  }
  return props.pokemon.sprite;
});

const typeNames = computed(() => {
  if (isFullPokemon(props.pokemon)) {
    return props.pokemon.types.map((t) => t.type.name);
  }
  return props.pokemon.types;
});

const typeColors: Record<string, string> = {
  normal: 'bg-gray-400',
  fire: 'bg-orange-500',
  water: 'bg-blue-500',
  electric: 'bg-yellow-400',
  grass: 'bg-green-500',
  ice: 'bg-cyan-300',
  fighting: 'bg-red-700',
  poison: 'bg-purple-500',
  ground: 'bg-amber-600',
  flying: 'bg-indigo-300',
  psychic: 'bg-pink-500',
  bug: 'bg-lime-500',
  rock: 'bg-stone-500',
  ghost: 'bg-purple-700',
  dragon: 'bg-violet-700',
  dark: 'bg-gray-800',
  steel: 'bg-slate-400',
  fairy: 'bg-pink-300',
};

function getTypeColor(type: string): string {
  return typeColors[type] ?? 'bg-gray-400';
}

function formatName(name: string): string {
  return name
    .split('-')
    .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
    .join(' ');
}
</script>

<template>
  <UiBaseCard hoverable class="flex flex-col">
    <div class="relative aspect-square bg-gray-50 rounded-lg mb-3 overflow-hidden">
      <img
        v-if="spriteUrl"
        :src="spriteUrl"
        :alt="pokemon.name"
        class="w-full h-full object-contain p-2"
        loading="lazy"
      />
      <div
        v-else
        class="w-full h-full flex items-center justify-center text-gray-400"
      >
        No Image
      </div>
      <span class="absolute top-2 right-2 text-xs text-gray-500 font-mono">
        #{{ String(pokemon.id).padStart(3, '0') }}
      </span>
    </div>

    <h3 class="font-semibold text-gray-900 text-center mb-2">
      {{ formatName(pokemon.name) }}
    </h3>

    <div class="flex flex-wrap justify-center gap-1 mb-3">
      <span
        v-for="type in typeNames"
        :key="type"
        :class="[getTypeColor(type), 'px-2 py-0.5 rounded-full text-xs text-white capitalize']"
      >
        {{ type }}
      </span>
    </div>

    <div v-if="showActions" class="flex gap-2 mt-auto">
      <UiBaseButton
        variant="outline"
        size="sm"
        class="flex-1"
        @click="emit('favorite', pokemon)"
      >
        {{ isFavorite ? 'Unfavorite' : 'Favorite' }}
      </UiBaseButton>
      <UiBaseButton
        variant="primary"
        size="sm"
        class="flex-1"
        @click="emit('addToTeam', pokemon)"
      >
        Add to Team
      </UiBaseButton>
    </div>
  </UiBaseCard>
</template>

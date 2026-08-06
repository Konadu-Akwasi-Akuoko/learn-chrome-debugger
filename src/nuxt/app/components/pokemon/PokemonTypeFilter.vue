<script setup lang="ts">
interface Props {
  selectedType: string | null;
}

defineProps<Props>();

const emit = defineEmits<{
  select: [type: string | null];
}>();

const pokemonTypes = [
  'normal',
  'fire',
  'water',
  'electric',
  'grass',
  'ice',
  'fighting',
  'poison',
  'ground',
  'flying',
  'psychic',
  'bug',
  'rock',
  'ghost',
  'dragon',
  'dark',
  'steel',
  'fairy',
] as const;

const typeColors: Record<string, { bg: string; text: string; border: string }> = {
  normal: { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-400' },
  fire: { bg: 'bg-orange-100', text: 'text-orange-700', border: 'border-orange-500' },
  water: { bg: 'bg-blue-100', text: 'text-blue-700', border: 'border-blue-500' },
  electric: { bg: 'bg-yellow-100', text: 'text-yellow-700', border: 'border-yellow-400' },
  grass: { bg: 'bg-green-100', text: 'text-green-700', border: 'border-green-500' },
  ice: { bg: 'bg-cyan-100', text: 'text-cyan-700', border: 'border-cyan-300' },
  fighting: { bg: 'bg-red-100', text: 'text-red-700', border: 'border-red-700' },
  poison: { bg: 'bg-purple-100', text: 'text-purple-700', border: 'border-purple-500' },
  ground: { bg: 'bg-amber-100', text: 'text-amber-700', border: 'border-amber-600' },
  flying: { bg: 'bg-indigo-100', text: 'text-indigo-700', border: 'border-indigo-300' },
  psychic: { bg: 'bg-pink-100', text: 'text-pink-700', border: 'border-pink-500' },
  bug: { bg: 'bg-lime-100', text: 'text-lime-700', border: 'border-lime-500' },
  rock: { bg: 'bg-stone-100', text: 'text-stone-700', border: 'border-stone-500' },
  ghost: { bg: 'bg-purple-100', text: 'text-purple-800', border: 'border-purple-700' },
  dragon: { bg: 'bg-violet-100', text: 'text-violet-800', border: 'border-violet-700' },
  dark: { bg: 'bg-gray-200', text: 'text-gray-800', border: 'border-gray-800' },
  steel: { bg: 'bg-slate-100', text: 'text-slate-700', border: 'border-slate-400' },
  fairy: { bg: 'bg-pink-100', text: 'text-pink-600', border: 'border-pink-300' },
};

function getTypeClasses(type: string, isSelected: boolean): string[] {
  const colors = typeColors[type] ?? { bg: 'bg-gray-100', text: 'text-gray-700', border: 'border-gray-400' };
  const baseClasses = [
    'px-3 py-1.5 rounded-full text-sm font-medium capitalize',
    'border-2 transition-all cursor-pointer',
    colors.text,
  ];

  if (isSelected) {
    return [...baseClasses, colors.bg, colors.border, 'ring-2 ring-offset-1 ring-blue-500'];
  }

  return [...baseClasses, 'bg-white', 'border-gray-200', 'hover:border-gray-300'];
}

function handleClick(type: string) {
  emit('select', type);
}

function handleClear() {
  emit('select', null);
}
</script>

<template>
  <div class="space-y-2">
    <div class="flex items-center justify-between">
      <span class="text-sm font-medium text-gray-700">Filter by Type</span>
      <button
        v-if="selectedType"
        type="button"
        class="text-sm text-blue-600 hover:text-blue-800"
        @click="handleClear"
      >
        Clear filter
      </button>
    </div>
    <div class="flex flex-wrap gap-2">
      <button
        v-for="type in pokemonTypes"
        :key="type"
        type="button"
        :class="getTypeClasses(type, selectedType === type)"
        @click="handleClick(type)"
      >
        {{ type }}
      </button>
    </div>
  </div>
</template>

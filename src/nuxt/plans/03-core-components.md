# Phase 3: Core Components

## Overview

Create reusable UI components, Pokemon display components, and lesson/exercise components.

---

## Step 1: UI Components

### File: `src/nuxt/app/components/ui/BaseButton.vue`

```vue
<script setup lang="ts">
interface Props {
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  disabled?: boolean;
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  variant: 'primary',
  size: 'md',
  disabled: false,
  loading: false
});

const emit = defineEmits<{
  click: [event: MouseEvent];
}>();

const variantClasses = {
  primary: 'bg-blue-600 text-white hover:bg-blue-700 focus:ring-blue-500',
  secondary: 'bg-gray-200 text-gray-900 hover:bg-gray-300 focus:ring-gray-500',
  danger: 'bg-red-600 text-white hover:bg-red-700 focus:ring-red-500',
  ghost: 'bg-transparent text-gray-700 hover:bg-gray-100 focus:ring-gray-500'
};

const sizeClasses = {
  sm: 'px-3 py-1.5 text-sm',
  md: 'px-4 py-2 text-base',
  lg: 'px-6 py-3 text-lg'
};
</script>

<template>
  <button
    :class="[
      'inline-flex items-center justify-center font-medium rounded-lg transition-colors',
      'focus:outline-none focus:ring-2 focus:ring-offset-2',
      'disabled:opacity-50 disabled:cursor-not-allowed',
      variantClasses[props.variant],
      sizeClasses[props.size]
    ]"
    :disabled="props.disabled || props.loading"
    @click="emit('click', $event)"
  >
    <svg
      v-if="props.loading"
      class="animate-spin -ml-1 mr-2 h-4 w-4"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      />
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"
      />
    </svg>
    <slot />
  </button>
</template>
```

### File: `src/nuxt/app/components/ui/BaseCard.vue`

```vue
<script setup lang="ts">
interface Props {
  padding?: 'none' | 'sm' | 'md' | 'lg';
  shadow?: 'none' | 'sm' | 'md' | 'lg';
  hoverable?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  padding: 'md',
  shadow: 'sm',
  hoverable: false
});

const paddingClasses = {
  none: '',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6'
};

const shadowClasses = {
  none: '',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg'
};
</script>

<template>
  <div
    :class="[
      'bg-white rounded-xl border border-gray-200',
      paddingClasses[props.padding],
      shadowClasses[props.shadow],
      props.hoverable && 'hover:shadow-md hover:border-gray-300 transition-all cursor-pointer'
    ]"
  >
    <slot />
  </div>
</template>
```

### File: `src/nuxt/app/components/ui/LoadingSpinner.vue`

```vue
<script setup lang="ts">
interface Props {
  size?: 'sm' | 'md' | 'lg';
  color?: string;
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  color: 'text-blue-600'
});

const sizeClasses = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12'
};
</script>

<template>
  <div class="flex items-center justify-center">
    <svg
      :class="['animate-spin', sizeClasses[props.size], props.color]"
      fill="none"
      viewBox="0 0 24 24"
    >
      <circle
        class="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        stroke-width="4"
      />
      <path
        class="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
      />
    </svg>
  </div>
</template>
```

### File: `src/nuxt/app/components/ui/BaseInput.vue`

```vue
<script setup lang="ts">
interface Props {
  modelValue: string;
  type?: 'text' | 'email' | 'password' | 'search' | 'number';
  placeholder?: string;
  disabled?: boolean;
  error?: string;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  disabled: false
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
}>();
</script>

<template>
  <div class="w-full">
    <input
      :type="props.type"
      :value="props.modelValue"
      :placeholder="props.placeholder"
      :disabled="props.disabled"
      :class="[
        'w-full px-4 py-2 rounded-lg border transition-colors',
        'focus:outline-none focus:ring-2 focus:ring-offset-0',
        props.error
          ? 'border-red-500 focus:ring-red-500'
          : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500',
        props.disabled && 'bg-gray-100 cursor-not-allowed'
      ]"
      @input="emit('update:modelValue', ($event.target as HTMLInputElement).value)"
    />
    <p v-if="props.error" class="mt-1 text-sm text-red-500">
      {{ props.error }}
    </p>
  </div>
</template>
```

---

## Step 2: Pokemon Components

### File: `src/nuxt/app/components/pokemon/PokemonCard.vue`

```vue
<script setup lang="ts">
import type { Pokemon, TeamPokemon } from '~/types';

interface Props {
  pokemon: Pokemon | TeamPokemon;
  showStats?: boolean;
  showActions?: boolean;
  isFavorite?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  showStats: false,
  showActions: true,
  isFavorite: false
});

const emit = defineEmits<{
  favorite: [];
  addToTeam: [];
  click: [];
}>();

const sprite = computed(() => {
  if ('sprites' in props.pokemon) {
    return props.pokemon.sprites.other['official-artwork'].front_default
      || props.pokemon.sprites.front_default;
  }
  return props.pokemon.sprite;
});

const types = computed(() => {
  if ('types' in props.pokemon) {
    return props.pokemon.types.map((t) => t.type.name);
  }
  return props.pokemon.types;
});

const typeColors: Record<string, string> = {
  normal: 'bg-gray-400',
  fire: 'bg-red-500',
  water: 'bg-blue-500',
  electric: 'bg-yellow-400',
  grass: 'bg-green-500',
  ice: 'bg-cyan-300',
  fighting: 'bg-orange-700',
  poison: 'bg-purple-500',
  ground: 'bg-amber-600',
  flying: 'bg-indigo-300',
  psychic: 'bg-pink-500',
  bug: 'bg-lime-500',
  rock: 'bg-stone-500',
  ghost: 'bg-violet-700',
  dragon: 'bg-indigo-700',
  dark: 'bg-gray-800',
  steel: 'bg-slate-400',
  fairy: 'bg-pink-300'
};
</script>

<template>
  <BaseCard hoverable class="relative" @click="emit('click')">
    <button
      v-if="props.showActions"
      class="absolute top-2 right-2 p-1 rounded-full hover:bg-gray-100 transition-colors"
      @click.stop="emit('favorite')"
    >
      <svg
        class="w-6 h-6"
        :class="props.isFavorite ? 'text-red-500 fill-current' : 'text-gray-400'"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z"
        />
      </svg>
    </button>

    <div class="flex flex-col items-center">
      <img
        :src="sprite"
        :alt="props.pokemon.name"
        class="w-32 h-32 object-contain"
        loading="lazy"
      />

      <h3 class="mt-2 text-lg font-semibold capitalize">
        {{ props.pokemon.name }}
      </h3>

      <p class="text-sm text-gray-500">
        #{{ String(props.pokemon.id).padStart(3, '0') }}
      </p>

      <div class="flex gap-2 mt-2">
        <span
          v-for="type in types"
          :key="type"
          :class="[
            'px-2 py-0.5 rounded-full text-xs text-white capitalize',
            typeColors[type] || 'bg-gray-500'
          ]"
        >
          {{ type }}
        </span>
      </div>

      <div v-if="props.showStats && 'stats' in props.pokemon" class="w-full mt-4">
        <div
          v-for="stat in props.pokemon.stats"
          :key="stat.stat.name"
          class="flex items-center gap-2 text-sm"
        >
          <span class="w-20 text-gray-600 capitalize">
            {{ stat.stat.name.replace('-', ' ') }}
          </span>
          <div class="flex-1 bg-gray-200 rounded-full h-2">
            <div
              class="bg-blue-500 h-2 rounded-full"
              :style="{ width: `${Math.min(stat.base_stat, 150) / 150 * 100}%` }"
            />
          </div>
          <span class="w-8 text-right font-medium">
            {{ stat.base_stat }}
          </span>
        </div>
      </div>

      <BaseButton
        v-if="props.showActions"
        variant="secondary"
        size="sm"
        class="mt-4"
        @click.stop="emit('addToTeam')"
      >
        Add to Team
      </BaseButton>
    </div>
  </BaseCard>
</template>
```

### File: `src/nuxt/app/components/pokemon/PokemonList.vue`

```vue
<script setup lang="ts">
import type { PokemonListItem } from '~/types';

interface Props {
  items: PokemonListItem[];
  loading?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  loading: false
});

const emit = defineEmits<{
  select: [name: string];
  loadMore: [];
}>();
</script>

<template>
  <div>
    <div
      v-if="props.loading && !props.items.length"
      class="flex justify-center py-12"
    >
      <LoadingSpinner size="lg" />
    </div>

    <div
      v-else-if="!props.items.length"
      class="text-center py-12 text-gray-500"
    >
      No Pokemon found
    </div>

    <div v-else class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      <BaseCard
        v-for="item in props.items"
        :key="item.name"
        hoverable
        class="flex items-center gap-3 cursor-pointer"
        @click="emit('select', item.name)"
      >
        <img
          :src="`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/${item.url.split('/').filter(Boolean).pop()}.png`"
          :alt="item.name"
          class="w-12 h-12"
          loading="lazy"
        />
        <span class="capitalize font-medium">{{ item.name }}</span>
      </BaseCard>
    </div>

    <div v-if="props.loading && props.items.length" class="flex justify-center py-4">
      <LoadingSpinner />
    </div>

    <div class="flex justify-center mt-6">
      <BaseButton
        variant="secondary"
        :loading="props.loading"
        @click="emit('loadMore')"
      >
        Load More
      </BaseButton>
    </div>
  </div>
</template>
```

### File: `src/nuxt/app/components/pokemon/PokemonSearch.vue`

```vue
<script setup lang="ts">
interface Props {
  modelValue: string;
  placeholder?: string;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Search Pokemon...'
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  search: [query: string];
}>();

const inputValue = ref(props.modelValue);

watch(() => props.modelValue, (val) => {
  inputValue.value = val;
});

const debouncedSearch = useDebounceFn((query: string) => {
  emit('search', query);
}, 300);

function handleInput(value: string) {
  inputValue.value = value;
  emit('update:modelValue', value);
  debouncedSearch(value);
}

function handleClear() {
  inputValue.value = '';
  emit('update:modelValue', '');
  emit('search', '');
}
</script>

<template>
  <div class="relative">
    <div class="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
      <svg
        class="h-5 w-5 text-gray-400"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
        />
      </svg>
    </div>

    <input
      type="search"
      :value="inputValue"
      :placeholder="props.placeholder"
      class="w-full pl-10 pr-10 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
      @input="handleInput(($event.target as HTMLInputElement).value)"
    />

    <button
      v-if="inputValue"
      class="absolute inset-y-0 right-0 pr-3 flex items-center"
      @click="handleClear"
    >
      <svg
        class="h-5 w-5 text-gray-400 hover:text-gray-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M6 18L18 6M6 6l12 12"
        />
      </svg>
    </button>
  </div>
</template>
```

### File: `src/nuxt/app/components/pokemon/PokemonTypeFilter.vue`

```vue
<script setup lang="ts">
interface Props {
  selectedType: string | null;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  select: [type: string | null];
}>();

const types = [
  'normal', 'fire', 'water', 'electric', 'grass', 'ice',
  'fighting', 'poison', 'ground', 'flying', 'psychic', 'bug',
  'rock', 'ghost', 'dragon', 'dark', 'steel', 'fairy'
];

const typeColors: Record<string, string> = {
  normal: 'bg-gray-400 hover:bg-gray-500',
  fire: 'bg-red-500 hover:bg-red-600',
  water: 'bg-blue-500 hover:bg-blue-600',
  electric: 'bg-yellow-400 hover:bg-yellow-500',
  grass: 'bg-green-500 hover:bg-green-600',
  ice: 'bg-cyan-300 hover:bg-cyan-400',
  fighting: 'bg-orange-700 hover:bg-orange-800',
  poison: 'bg-purple-500 hover:bg-purple-600',
  ground: 'bg-amber-600 hover:bg-amber-700',
  flying: 'bg-indigo-300 hover:bg-indigo-400',
  psychic: 'bg-pink-500 hover:bg-pink-600',
  bug: 'bg-lime-500 hover:bg-lime-600',
  rock: 'bg-stone-500 hover:bg-stone-600',
  ghost: 'bg-violet-700 hover:bg-violet-800',
  dragon: 'bg-indigo-700 hover:bg-indigo-800',
  dark: 'bg-gray-800 hover:bg-gray-900',
  steel: 'bg-slate-400 hover:bg-slate-500',
  fairy: 'bg-pink-300 hover:bg-pink-400'
};
</script>

<template>
  <div class="flex flex-wrap gap-2">
    <button
      :class="[
        'px-3 py-1 rounded-full text-sm font-medium transition-colors',
        props.selectedType === null
          ? 'bg-blue-600 text-white'
          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
      ]"
      @click="emit('select', null)"
    >
      All
    </button>

    <button
      v-for="type in types"
      :key="type"
      :class="[
        'px-3 py-1 rounded-full text-sm font-medium capitalize transition-colors',
        props.selectedType === type
          ? `${typeColors[type]} text-white ring-2 ring-offset-1 ring-current`
          : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
      ]"
      @click="emit('select', type)"
    >
      {{ type }}
    </button>
  </div>
</template>
```

---

## Step 3: Lesson Tab Components

### File: `src/nuxt/app/components/tabs/LessonTabs.vue`

```vue
<script setup lang="ts">
interface Props {
  activeTab: 'theory' | 'demo' | 'exercise';
}

const props = defineProps<Props>();

const emit = defineEmits<{
  'update:activeTab': [tab: 'theory' | 'demo' | 'exercise'];
}>();

const tabs = [
  { id: 'theory', label: 'Theory', icon: 'book' },
  { id: 'demo', label: 'Demo', icon: 'play' },
  { id: 'exercise', label: 'Exercise', icon: 'code' }
] as const;
</script>

<template>
  <div class="border-b border-gray-200">
    <nav class="flex -mb-px">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        :class="[
          'flex items-center gap-2 px-6 py-3 text-sm font-medium border-b-2 transition-colors',
          props.activeTab === tab.id
            ? 'border-blue-500 text-blue-600'
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
        ]"
        @click="emit('update:activeTab', tab.id)"
      >
        <svg v-if="tab.icon === 'book'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
        </svg>
        <svg v-else-if="tab.icon === 'play'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
        <svg v-else-if="tab.icon === 'code'" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 20l4-16m4 4l4 4-4 4M6 16l-4-4 4-4" />
        </svg>
        {{ tab.label }}
      </button>
    </nav>
  </div>
</template>
```

### File: `src/nuxt/app/components/tabs/TheoryTab.vue`

```vue
<script setup lang="ts">
interface Props {
  content: string;
}

defineProps<Props>();
</script>

<template>
  <div class="prose prose-blue max-w-none py-6">
    <ContentRenderer :value="{ body: content }" />
  </div>
</template>
```

### File: `src/nuxt/app/components/tabs/DemoTab.vue`

```vue
<script setup lang="ts">
interface Props {
  description: string;
}

defineProps<Props>();
</script>

<template>
  <div class="py-6">
    <div class="mb-6 p-4 bg-blue-50 border border-blue-200 rounded-lg">
      <h3 class="text-lg font-semibold text-blue-900 mb-2">Demo Instructions</h3>
      <p class="text-blue-800">{{ description }}</p>
    </div>

    <div class="border border-gray-200 rounded-lg p-4 min-h-[400px]">
      <slot />
    </div>
  </div>
</template>
```

### File: `src/nuxt/app/components/tabs/ExerciseTab.vue`

```vue
<script setup lang="ts">
import type { Exercise } from '~/types';

interface Props {
  exercise: Exercise;
}

defineProps<Props>();
</script>

<template>
  <div class="py-6">
    <ExerciseWrapper :exercise="exercise">
      <slot />
    </ExerciseWrapper>
  </div>
</template>
```

---

## Step 4: Exercise Components

### File: `src/nuxt/app/components/exercise/ExerciseWrapper.vue`

```vue
<script setup lang="ts">
import type { Exercise } from '~/types';

interface Props {
  exercise: Exercise;
}

const props = defineProps<Props>();

const { isBugEnabled, toggleBug } = useBugToggle(props.exercise.id);
const {
  state,
  isLoading,
  startExercise,
  completeExercise,
  revealHint,
  revealSolution,
  resetExercise
} = useExerciseState(props.exercise.id);

const difficultyColors = {
  beginner: 'bg-green-100 text-green-800',
  intermediate: 'bg-yellow-100 text-yellow-800',
  advanced: 'bg-red-100 text-red-800'
};
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-start justify-between">
      <div>
        <div class="flex items-center gap-3">
          <h2 class="text-xl font-bold">{{ props.exercise.title }}</h2>
          <span
            :class="[
              'px-2 py-0.5 rounded-full text-xs font-medium capitalize',
              difficultyColors[props.exercise.difficulty]
            ]"
          >
            {{ props.exercise.difficulty }}
          </span>
        </div>
        <p class="mt-1 text-gray-600">{{ props.exercise.description }}</p>
      </div>

      <div class="flex items-center gap-2">
        <label class="flex items-center gap-2 text-sm">
          <input
            type="checkbox"
            :checked="isBugEnabled"
            class="rounded border-gray-300 text-blue-600 focus:ring-blue-500"
            @change="toggleBug"
          />
          Bug enabled
        </label>
      </div>
    </div>

    <div class="bg-gray-50 rounded-lg p-4">
      <h3 class="font-semibold mb-2">Objectives</h3>
      <ul class="space-y-1">
        <li
          v-for="(objective, index) in props.exercise.objectives"
          :key="index"
          class="flex items-start gap-2 text-sm"
        >
          <svg class="w-5 h-5 text-gray-400 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          {{ objective }}
        </li>
      </ul>
    </div>

    <div v-if="!state?.started" class="flex justify-center">
      <BaseButton :loading="isLoading" @click="startExercise">
        Start Exercise
      </BaseButton>
    </div>

    <template v-else>
      <div class="border border-gray-200 rounded-lg p-4 min-h-[300px]">
        <slot />
      </div>

      <HintSystem
        :hints="props.exercise.hints"
        :revealed-hints="state?.hintsRevealed ?? []"
        @reveal="revealHint"
      />

      <SolutionReveal
        :solution="props.exercise.solution"
        :revealed="state?.solutionRevealed ?? false"
        @reveal="revealSolution"
      />

      <div class="flex justify-between pt-4 border-t border-gray-200">
        <BaseButton variant="ghost" @click="resetExercise">
          Reset Exercise
        </BaseButton>

        <BaseButton
          v-if="!state?.completed"
          :loading="isLoading"
          @click="completeExercise"
        >
          Mark Complete
        </BaseButton>

        <div v-else class="flex items-center gap-2 text-green-600">
          <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          Completed!
        </div>
      </div>
    </template>
  </div>
</template>
```

### File: `src/nuxt/app/components/exercise/HintSystem.vue`

```vue
<script setup lang="ts">
import type { ExerciseHint } from '~/types';

interface Props {
  hints: ExerciseHint[];
  revealedHints: string[];
}

const props = defineProps<Props>();

const emit = defineEmits<{
  reveal: [hintId: string];
}>();

const sortedHints = computed(() =>
  [...props.hints].sort((a, b) => a.order - b.order)
);

function isRevealed(hintId: string): boolean {
  return props.revealedHints.includes(hintId);
}

function canReveal(hint: ExerciseHint): boolean {
  const index = sortedHints.value.findIndex((h) => h.id === hint.id);
  if (index === 0) return true;
  const previousHint = sortedHints.value[index - 1];
  return isRevealed(previousHint.id);
}
</script>

<template>
  <div class="space-y-3">
    <h3 class="font-semibold flex items-center gap-2">
      <svg class="w-5 h-5 text-yellow-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
        <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
      </svg>
      Hints
    </h3>

    <div
      v-for="hint in sortedHints"
      :key="hint.id"
      class="border border-gray-200 rounded-lg overflow-hidden"
    >
      <div
        v-if="isRevealed(hint.id)"
        class="p-4 bg-yellow-50"
      >
        <div class="flex items-start gap-2">
          <span class="text-yellow-600 font-medium">Hint {{ hint.order }}:</span>
          <p class="text-gray-700">{{ hint.text }}</p>
        </div>
      </div>

      <button
        v-else
        :disabled="!canReveal(hint)"
        class="w-full p-4 text-left hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed"
        @click="emit('reveal', hint.id)"
      >
        <span class="text-gray-600">
          Click to reveal Hint {{ hint.order }}
        </span>
      </button>
    </div>
  </div>
</template>
```

### File: `src/nuxt/app/components/exercise/SolutionReveal.vue`

```vue
<script setup lang="ts">
import type { ExerciseSolution } from '~/types';

interface Props {
  solution: ExerciseSolution;
  revealed: boolean;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  reveal: [];
}>();

const showConfirm = ref(false);
</script>

<template>
  <div class="border border-gray-200 rounded-lg overflow-hidden">
    <div v-if="props.revealed" class="p-4 bg-green-50">
      <h3 class="font-semibold text-green-800 mb-3">Solution</h3>

      <div class="space-y-4">
        <div>
          <h4 class="font-medium text-green-700 mb-1">Explanation</h4>
          <p class="text-gray-700">{{ props.solution.explanation }}</p>
        </div>

        <div>
          <h4 class="font-medium text-green-700 mb-1">Steps</h4>
          <ol class="list-decimal list-inside space-y-1 text-gray-700">
            <li v-for="(step, index) in props.solution.steps" :key="index">
              {{ step }}
            </li>
          </ol>
        </div>

        <div v-if="props.solution.codeSnippet">
          <h4 class="font-medium text-green-700 mb-1">Code</h4>
          <pre class="bg-gray-900 text-gray-100 p-4 rounded-lg overflow-x-auto text-sm">{{ props.solution.codeSnippet }}</pre>
        </div>
      </div>
    </div>

    <div v-else class="p-4">
      <div v-if="showConfirm" class="flex items-center justify-between">
        <span class="text-amber-600">Are you sure? Try solving it yourself first!</span>
        <div class="flex gap-2">
          <BaseButton variant="ghost" size="sm" @click="showConfirm = false">
            Cancel
          </BaseButton>
          <BaseButton variant="danger" size="sm" @click="emit('reveal')">
            Show Solution
          </BaseButton>
        </div>
      </div>

      <button
        v-else
        class="w-full text-left text-gray-600 hover:text-gray-800"
        @click="showConfirm = true"
      >
        Click to reveal solution (try hints first!)
      </button>
    </div>
  </div>
</template>
```

---

## Validation Checklist

After completing this phase, verify:

- [ ] All components render without errors
- [ ] BaseButton shows loading state when `loading` prop is true
- [ ] PokemonCard displays Pokemon data correctly
- [ ] PokemonSearch debounces input
- [ ] LessonTabs switches between tabs
- [ ] ExerciseWrapper tracks exercise state
- [ ] HintSystem reveals hints in order
- [ ] SolutionReveal shows confirmation before revealing

---

## Directory Structure After Phase 3

```
src/nuxt/app/components/
├── ui/
│   ├── BaseButton.vue
│   ├── BaseCard.vue
│   ├── BaseInput.vue
│   └── LoadingSpinner.vue
├── pokemon/
│   ├── PokemonCard.vue
│   ├── PokemonList.vue
│   ├── PokemonSearch.vue
│   └── PokemonTypeFilter.vue
├── tabs/
│   ├── LessonTabs.vue
│   ├── TheoryTab.vue
│   ├── DemoTab.vue
│   └── ExerciseTab.vue
└── exercise/
    ├── ExerciseWrapper.vue
    ├── HintSystem.vue
    └── SolutionReveal.vue
```

---

## Next Phase

Proceed to **04-pages-navigation.md** to create layouts and pages.

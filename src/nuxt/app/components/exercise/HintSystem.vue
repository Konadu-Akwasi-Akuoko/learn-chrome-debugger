<script setup lang="ts">
import type { ExerciseHint } from '../../../types/exercise';

interface Props {
  hints: ExerciseHint[];
  hasMore: boolean;
  totalHints: number;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  reveal: [];
}>();

const isExpanded = ref(true);

function toggleExpanded() {
  isExpanded.value = !isExpanded.value;
}
</script>

<template>
  <div class="bg-yellow-50 border border-yellow-200 rounded-lg overflow-hidden">
    <button
      type="button"
      class="w-full flex items-center justify-between px-4 py-3 text-left hover:bg-yellow-100 transition-colors"
      @click="toggleExpanded"
    >
      <div class="flex items-center gap-2">
        <svg
          class="h-5 w-5 text-yellow-600"
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path
            fill-rule="evenodd"
            d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-3a1 1 0 00-.867.5 1 1 0 11-1.731-1A3 3 0 0113 8a3.001 3.001 0 01-2 2.83V11a1 1 0 11-2 0v-1a1 1 0 011-1 1 1 0 100-2zm0 8a1 1 0 100-2 1 1 0 000 2z"
            clip-rule="evenodd"
          />
        </svg>
        <span class="font-medium text-yellow-800">
          Hints ({{ hints.length }}/{{ totalHints }})
        </span>
      </div>
      <svg
        :class="[
          'h-5 w-5 text-yellow-600 transition-transform',
          isExpanded ? 'rotate-180' : '',
        ]"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          stroke-linecap="round"
          stroke-linejoin="round"
          stroke-width="2"
          d="M19 9l-7 7-7-7"
        />
      </svg>
    </button>

    <div v-show="isExpanded" class="px-4 pb-4 space-y-3">
      <div
        v-if="hints.length === 0"
        class="text-sm text-yellow-700 italic"
      >
        No hints revealed yet. Click below to get your first hint.
      </div>

      <div
        v-for="(hint, index) in hints"
        :key="hint.id"
        class="flex gap-3 text-sm"
      >
        <span class="flex-shrink-0 w-6 h-6 flex items-center justify-center bg-yellow-200 text-yellow-800 rounded-full font-medium">
          {{ index + 1 }}
        </span>
        <p class="text-yellow-800 pt-0.5">{{ hint.text }}</p>
      </div>

      <UiBaseButton
        v-if="hasMore"
        variant="outline"
        size="sm"
        class="mt-3"
        @click="emit('reveal')"
      >
        Reveal Next Hint
      </UiBaseButton>

      <p
        v-else-if="hints.length > 0"
        class="text-sm text-yellow-600 italic mt-2"
      >
        All hints revealed. Check the solution if you're still stuck.
      </p>
    </div>
  </div>
</template>

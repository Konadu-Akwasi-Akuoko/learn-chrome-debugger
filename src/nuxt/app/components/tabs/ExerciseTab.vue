<script setup lang="ts">
import type { Exercise } from '../../../types/exercise';

interface Props {
  exercise: Exercise;
}

defineProps<Props>();

function getDifficultyColor(difficulty: string): string {
  const colors: Record<string, string> = {
    beginner: 'bg-green-100 text-green-800',
    intermediate: 'bg-yellow-100 text-yellow-800',
    advanced: 'bg-red-100 text-red-800',
  };
  return colors[difficulty] ?? 'bg-gray-100 text-gray-800';
}
</script>

<template>
  <div>
    <header class="mb-6">
      <div class="flex items-center justify-between mb-2">
        <h2 class="text-lg font-semibold text-gray-900">
          {{ exercise.title }}
        </h2>
        <span
          :class="[getDifficultyColor(exercise.difficulty), 'px-2 py-1 rounded text-xs font-medium capitalize']"
        >
          {{ exercise.difficulty }}
        </span>
      </div>
      <p class="text-gray-600 mb-4">
        {{ exercise.description }}
      </p>

      <div
        v-if="exercise.objectives.length > 0"
        class="bg-gray-50 border border-gray-200 rounded-lg p-4"
      >
        <h3 class="text-sm font-medium text-gray-700 mb-2">Objectives</h3>
        <ul class="list-disc list-inside space-y-1 text-sm text-gray-600">
          <li v-for="(objective, index) in exercise.objectives" :key="index">
            {{ objective }}
          </li>
        </ul>
      </div>
    </header>

    <slot />
  </div>
</template>

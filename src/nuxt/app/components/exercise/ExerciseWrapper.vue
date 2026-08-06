<script setup lang="ts">
import type { ExerciseHint, ExerciseSolution } from '../../../types/exercise';
import { useBugToggle } from '../../composables/exercise/useBugToggle';
import { useExerciseState } from '../../composables/exercise/useExerciseState';

interface Props {
  exerciseId: string;
  lessonId: string;
  bugId: string;
  hints: ExerciseHint[];
  solution: ExerciseSolution;
}

const props = defineProps<Props>();

const emit = defineEmits<{
  complete: [];
  reset: [];
}>();

const { isBugEnabled, toggleBug } = useBugToggle(props.lessonId);
const { isCompleted, hintsRevealed, revealHint, markCompleted, reset } = useExerciseState(
  props.exerciseId,
  props.lessonId,
  props.bugId
);

const sortedHints = computed(() => {
  return [...props.hints].sort((a, b) => a.order - b.order);
});

const availableHints = computed(() => {
  return sortedHints.value.slice(0, hintsRevealed.value);
});

const hasMoreHints = computed(() => {
  return hintsRevealed.value < props.hints.length;
});

function handleRevealHint() {
  revealHint();
}

function handleComplete() {
  markCompleted();
  emit('complete');
}

function handleReset() {
  reset();
  emit('reset');
}
</script>

<template>
  <div class="space-y-6">
    <div class="flex items-center justify-between bg-gray-50 rounded-lg p-4">
      <div class="flex items-center gap-4">
        <span class="text-sm font-medium text-gray-700">Bug Mode</span>
        <button
          type="button"
          :class="[
            'relative inline-flex h-6 w-11 items-center rounded-full transition-colors',
            isBugEnabled ? 'bg-red-500' : 'bg-green-500',
          ]"
          @click="toggleBug"
        >
          <span
            :class="[
              'inline-block h-4 w-4 transform rounded-full bg-white transition-transform',
              isBugEnabled ? 'translate-x-6' : 'translate-x-1',
            ]"
          />
        </button>
        <span
          :class="[
            'text-sm font-medium',
            isBugEnabled ? 'text-red-600' : 'text-green-600',
          ]"
        >
          {{ isBugEnabled ? 'Bug Enabled' : 'Bug Fixed' }}
        </span>
      </div>

      <div v-if="isCompleted" class="flex items-center gap-2 text-green-600">
        <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
          <path
            fill-rule="evenodd"
            d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
            clip-rule="evenodd"
          />
        </svg>
        <span class="text-sm font-medium">Completed</span>
      </div>
    </div>

    <div class="bg-white border border-gray-200 rounded-lg p-6">
      <slot :is-bug-enabled="isBugEnabled" />
    </div>

    <ExerciseHintSystem
      :hints="availableHints"
      :has-more="hasMoreHints"
      :total-hints="hints.length"
      @reveal="handleRevealHint"
    />

    <div class="flex items-center justify-between pt-4 border-t border-gray-200">
      <UiBaseButton
        v-if="!isCompleted"
        variant="primary"
        @click="handleComplete"
      >
        Mark as Complete
      </UiBaseButton>

      <ExerciseSolutionReveal
        v-if="isCompleted"
        :solution="solution"
      />

      <UiBaseButton
        variant="ghost"
        @click="handleReset"
      >
        Reset Progress
      </UiBaseButton>
    </div>
  </div>
</template>

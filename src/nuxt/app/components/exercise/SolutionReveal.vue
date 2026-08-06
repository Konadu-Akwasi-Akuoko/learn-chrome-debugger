<script setup lang="ts">
import type { ExerciseSolution } from '../../../types/exercise';

interface Props {
  solution: ExerciseSolution;
}

defineProps<Props>();

const isRevealed = ref(false);
const showConfirmation = ref(false);

function requestReveal() {
  showConfirmation.value = true;
}

function confirmReveal() {
  showConfirmation.value = false;
  isRevealed.value = true;
}

function cancelReveal() {
  showConfirmation.value = false;
}

function hideSolution() {
  isRevealed.value = false;
}
</script>

<template>
  <div>
    <UiBaseButton
      v-if="!isRevealed && !showConfirmation"
      variant="secondary"
      @click="requestReveal"
    >
      View Solution
    </UiBaseButton>

    <div
      v-if="showConfirmation"
      class="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
    >
      <div class="bg-white rounded-lg shadow-xl max-w-md w-full mx-4 p-6">
        <h3 class="text-lg font-semibold text-gray-900 mb-2">
          Reveal Solution?
        </h3>
        <p class="text-gray-600 mb-6">
          We recommend trying to solve the exercise yourself first. Viewing the solution will show you the complete answer.
        </p>
        <div class="flex justify-end gap-3">
          <UiBaseButton variant="ghost" @click="cancelReveal">
            Keep Trying
          </UiBaseButton>
          <UiBaseButton variant="primary" @click="confirmReveal">
            Show Solution
          </UiBaseButton>
        </div>
      </div>
    </div>

    <div
      v-if="isRevealed"
      class="bg-green-50 border border-green-200 rounded-lg p-6 space-y-4"
    >
      <div class="flex items-center justify-between">
        <h3 class="font-semibold text-green-800 flex items-center gap-2">
          <svg class="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
            <path
              fill-rule="evenodd"
              d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
              clip-rule="evenodd"
            />
          </svg>
          Solution
        </h3>
        <button
          type="button"
          class="text-sm text-green-600 hover:text-green-800"
          @click="hideSolution"
        >
          Hide
        </button>
      </div>

      <div>
        <h4 class="text-sm font-medium text-green-700 mb-2">Explanation</h4>
        <p class="text-green-800">{{ solution.explanation }}</p>
      </div>

      <div v-if="solution.steps.length > 0">
        <h4 class="text-sm font-medium text-green-700 mb-2">Steps</h4>
        <ol class="list-decimal list-inside space-y-1 text-green-800">
          <li v-for="(step, index) in solution.steps" :key="index">
            {{ step }}
          </li>
        </ol>
      </div>

      <div v-if="solution.codeSnippet">
        <h4 class="text-sm font-medium text-green-700 mb-2">Code Fix</h4>
        <pre class="bg-gray-900 text-gray-100 rounded-lg p-4 overflow-x-auto text-sm"><code>{{ solution.codeSnippet }}</code></pre>
      </div>
    </div>
  </div>
</template>

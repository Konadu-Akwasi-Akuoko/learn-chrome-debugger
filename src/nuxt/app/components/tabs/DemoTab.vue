<script setup lang="ts">
interface Props {
  title?: string;
  instructions?: string[];
}

withDefaults(defineProps<Props>(), {
  title: 'Interactive Demo',
  instructions: () => [],
});
</script>

<template>
  <div>
    <header v-if="title || instructions.length > 0" class="mb-6">
      <h2 v-if="title" class="text-lg font-semibold text-gray-900 mb-3">
        {{ title }}
      </h2>
      <div
        v-if="instructions.length > 0"
        class="bg-blue-50 border border-blue-200 rounded-lg p-4"
      >
        <h3 class="text-sm font-medium text-blue-800 mb-2">Instructions</h3>
        <ol class="list-decimal list-inside space-y-1 text-sm text-blue-700">
          <li v-for="(instruction, index) in instructions" :key="index">
            {{ instruction }}
          </li>
        </ol>
      </div>
    </header>

    <div class="bg-white border border-gray-200 rounded-lg p-4">
      <slot />
    </div>
  </div>
</template>

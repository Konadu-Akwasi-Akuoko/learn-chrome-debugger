<script setup lang="ts">
import { useDebounceFn } from '@vueuse/core';

interface Props {
  modelValue: string;
  placeholder?: string;
  debounceMs?: number;
}

const props = withDefaults(defineProps<Props>(), {
  placeholder: 'Search Pokemon...',
  debounceMs: 300,
});

const emit = defineEmits<{
  'update:modelValue': [value: string];
  search: [value: string];
}>();

const localValue = ref(props.modelValue);

watch(
  () => props.modelValue,
  (newValue) => {
    localValue.value = newValue;
  }
);

const debouncedSearch = useDebounceFn((value: string) => {
  emit('search', value);
}, props.debounceMs);

function handleInput(value: string | number) {
  const stringValue = String(value);
  localValue.value = stringValue;
  emit('update:modelValue', stringValue);
  debouncedSearch(stringValue);
}

function handleClear() {
  localValue.value = '';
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
    <UiBaseInput
      :model-value="localValue"
      type="search"
      :placeholder="placeholder"
      class="pl-10"
      @update:model-value="handleInput"
    />
    <button
      v-if="localValue"
      type="button"
      class="absolute inset-y-0 right-0 pr-3 flex items-center text-gray-400 hover:text-gray-600"
      @click="handleClear"
    >
      <svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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

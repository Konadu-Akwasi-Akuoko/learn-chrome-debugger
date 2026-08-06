<script setup lang="ts">
type SpinnerSize = 'sm' | 'md' | 'lg';
type SpinnerColor = 'primary' | 'white' | 'gray';

interface Props {
  size?: SpinnerSize;
  color?: SpinnerColor;
}

const props = withDefaults(defineProps<Props>(), {
  size: 'md',
  color: 'primary',
});

const sizeClasses: Record<SpinnerSize, string> = {
  sm: 'h-4 w-4',
  md: 'h-8 w-8',
  lg: 'h-12 w-12',
};

const colorClasses: Record<SpinnerColor, string> = {
  primary: 'text-blue-600',
  white: 'text-white',
  gray: 'text-gray-400',
};

const spinnerClasses = computed(() => [
  'animate-spin',
  sizeClasses[props.size],
  colorClasses[props.color],
]);
</script>

<template>
  <svg
    :class="spinnerClasses"
    fill="none"
    viewBox="0 0 24 24"
    aria-label="Loading"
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
</template>

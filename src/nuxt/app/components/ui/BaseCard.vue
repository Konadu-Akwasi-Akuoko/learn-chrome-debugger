<script setup lang="ts">
type PaddingSize = 'none' | 'sm' | 'md' | 'lg';
type ShadowSize = 'none' | 'sm' | 'md' | 'lg';

interface Props {
  padding?: PaddingSize;
  shadow?: ShadowSize;
  hoverable?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  padding: 'md',
  shadow: 'sm',
  hoverable: false,
});

const paddingClasses: Record<PaddingSize, string> = {
  none: 'p-0',
  sm: 'p-3',
  md: 'p-4',
  lg: 'p-6',
};

const shadowClasses: Record<ShadowSize, string> = {
  none: 'shadow-none',
  sm: 'shadow-sm',
  md: 'shadow-md',
  lg: 'shadow-lg',
};

const cardClasses = computed(() => [
  'bg-white rounded-lg border border-gray-200',
  paddingClasses[props.padding],
  shadowClasses[props.shadow],
  {
    'transition-shadow hover:shadow-md': props.hoverable,
  },
]);
</script>

<template>
  <div :class="cardClasses">
    <slot />
  </div>
</template>

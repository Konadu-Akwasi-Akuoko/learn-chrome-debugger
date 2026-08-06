<script setup lang="ts">
type InputType = 'text' | 'email' | 'password' | 'number' | 'search' | 'tel' | 'url';

interface Props {
  modelValue: string | number;
  type?: InputType;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  id?: string;
  name?: string;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  placeholder: '',
  error: '',
  disabled: false,
  id: '',
  name: '',
});

const emit = defineEmits<{
  'update:modelValue': [value: string | number];
}>();

const inputClasses = computed(() => [
  'block w-full rounded-lg border px-3 py-2 text-gray-900 placeholder-gray-500',
  'focus:outline-none focus:ring-2 focus:ring-offset-0 transition-colors',
  props.error
    ? 'border-red-500 focus:border-red-500 focus:ring-red-500'
    : 'border-gray-300 focus:border-blue-500 focus:ring-blue-500',
  {
    'bg-gray-100 cursor-not-allowed': props.disabled,
    'bg-white': !props.disabled,
  },
]);

function handleInput(event: Event) {
  const target = event.target as HTMLInputElement;
  const value = props.type === 'number' ? Number(target.value) : target.value;
  emit('update:modelValue', value);
}
</script>

<template>
  <div class="w-full">
    <input
      :id="id"
      :name="name"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :class="inputClasses"
      @input="handleInput"
    />
    <p v-if="error" class="mt-1 text-sm text-red-600">
      {{ error }}
    </p>
  </div>
</template>

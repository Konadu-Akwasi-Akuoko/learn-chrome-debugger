<script setup lang="ts">
import { curriculum } from '../../../data/curriculum';

definePageMeta({
  layout: 'lesson'
});

const route = useRoute();
const partId = computed(() => Number(route.params.id));

const part = computed(() =>
  curriculum.parts.find((p) => p.id === partId.value)
);

if (!part.value) {
  throw createError({
    statusCode: 404,
    statusMessage: `Part ${partId.value} not found`
  });
}
</script>

<template>
  <div v-if="part">
    <div class="mb-8">
      <div class="flex items-center gap-4 mb-4">
        <span class="text-5xl">{{ part.icon }}</span>
        <div>
          <span
            :class="[
              'inline-block px-2 py-0.5 rounded text-xs font-medium mb-1',
              part.coverage === 'deep'
                ? 'bg-blue-100 text-blue-800'
                : 'bg-gray-100 text-gray-600'
            ]"
          >
            {{ part.coverage === 'deep' ? 'Deep Coverage' : 'Light Coverage' }}
          </span>
          <h1 class="text-3xl font-bold text-gray-900">
            Part {{ part.id }}: {{ part.title }}
          </h1>
        </div>
      </div>
      <p class="text-lg text-gray-600">
        {{ part.description }}
      </p>
    </div>

    <div class="space-y-4">
      <h2 class="text-xl font-semibold text-gray-900">Lessons</h2>

      <div class="space-y-3">
        <NuxtLink
          v-for="lesson in part.lessons"
          :key="lesson.id"
          :to="`/part-${part.id}/${lesson.slug}`"
          class="block group"
        >
          <UiBaseCard hoverable>
            <div class="flex items-center justify-between">
              <div>
                <h3 class="font-medium text-gray-900 group-hover:text-blue-600 transition-colors">
                  {{ lesson.order }}. {{ lesson.title }}
                </h3>
                <p class="text-sm text-gray-500 mt-1">
                  {{ lesson.description }}
                </p>
              </div>

              <div class="flex items-center gap-4">
                <span
                  :class="[
                    'px-2 py-1 rounded text-xs font-medium capitalize',
                    {
                      beginner: 'bg-green-100 text-green-800',
                      intermediate: 'bg-yellow-100 text-yellow-800',
                      advanced: 'bg-red-100 text-red-800'
                    }[lesson.exercise.difficulty]
                  ]"
                >
                  {{ lesson.exercise.difficulty }}
                </span>

                <svg
                  class="w-5 h-5 text-gray-400 group-hover:text-blue-600 transition-colors"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M9 5l7 7-7 7"
                  />
                </svg>
              </div>
            </div>
          </UiBaseCard>
        </NuxtLink>
      </div>
    </div>

    <div class="mt-8 flex justify-between">
      <NuxtLink
        v-if="partId > 1"
        :to="`/part-${partId - 1}`"
        class="text-blue-600 hover:text-blue-700 flex items-center gap-1"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        Previous Part
      </NuxtLink>
      <div v-else />

      <NuxtLink
        v-if="partId < curriculum.parts.length"
        :to="`/part-${partId + 1}`"
        class="text-blue-600 hover:text-blue-700 flex items-center gap-1"
      >
        Next Part
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </NuxtLink>
    </div>
  </div>
</template>

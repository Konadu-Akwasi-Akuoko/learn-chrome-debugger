<script setup lang="ts">
import { curriculum } from '../../../data/curriculum';

const route = useRoute();

function isPartActive(partId: number): boolean {
  return route.path.startsWith(`/part-${partId}`);
}

function isLessonActive(partId: number, lessonSlug: string): boolean {
  return route.path === `/part-${partId}/${lessonSlug}`;
}
</script>

<template>
  <aside class="w-64 bg-gray-50 border-r border-gray-200 overflow-y-auto">
    <nav class="p-4 space-y-2">
      <div v-for="part in curriculum.parts" :key="part.id">
        <NuxtLink
          :to="`/part-${part.id}`"
          :class="[
            'flex items-center gap-2 px-3 py-2 rounded-lg font-medium transition-colors',
            isPartActive(part.id)
              ? 'bg-blue-100 text-blue-700'
              : 'text-gray-700 hover:bg-gray-100'
          ]"
        >
          <span class="text-lg">{{ part.icon }}</span>
          <span class="text-sm">{{ part.title }}</span>
          <span
            :class="[
              'ml-auto text-xs px-1.5 py-0.5 rounded',
              part.coverage === 'deep' ? 'bg-blue-200 text-blue-800' : 'bg-gray-200 text-gray-600'
            ]"
          >
            {{ part.lessons.length }}
          </span>
        </NuxtLink>

        <div
          v-if="isPartActive(part.id)"
          class="ml-6 mt-1 space-y-1"
        >
          <NuxtLink
            v-for="lesson in part.lessons"
            :key="lesson.id"
            :to="`/part-${part.id}/${lesson.slug}`"
            :class="[
              'block px-3 py-1.5 rounded-md text-sm transition-colors',
              isLessonActive(part.id, lesson.slug)
                ? 'bg-blue-50 text-blue-600 font-medium'
                : 'text-gray-600 hover:bg-gray-100'
            ]"
          >
            {{ lesson.title }}
          </NuxtLink>
        </div>
      </div>
    </nav>
  </aside>
</template>

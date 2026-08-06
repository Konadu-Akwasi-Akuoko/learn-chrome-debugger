<script setup lang="ts">
import { curriculum } from '../../../data/curriculum';

definePageMeta({
  layout: 'lesson'
});

const route = useRoute();
const router = useRouter();

const partId = computed(() => Number(route.params.id));
const lessonSlug = computed(() => route.params.lesson as string);

const part = computed(() =>
  curriculum.parts.find((p) => p.id === partId.value)
);

const lesson = computed(() =>
  part.value?.lessons.find((l) => l.slug === lessonSlug.value)
);

if (!part.value || !lesson.value) {
  throw createError({
    statusCode: 404,
    statusMessage: 'Lesson not found'
  });
}

type TabId = 'theory' | 'demo' | 'exercise';

const activeTab = ref<TabId>(
  (route.query.tab as TabId) || 'theory'
);

watch(activeTab, (tab) => {
  router.replace({ query: { ...route.query, tab } });
});

const currentLessonIndex = computed(() =>
  part.value?.lessons.findIndex((l) => l.slug === lessonSlug.value) ?? -1
);

const prevLesson = computed(() =>
  currentLessonIndex.value > 0
    ? part.value?.lessons[currentLessonIndex.value - 1]
    : null
);

const nextLesson = computed(() =>
  currentLessonIndex.value < (part.value?.lessons.length ?? 0) - 1
    ? part.value?.lessons[currentLessonIndex.value + 1]
    : null
);
</script>

<template>
  <div v-if="lesson && part">
    <div class="mb-6">
      <div class="flex items-center gap-2 text-sm text-gray-500 mb-2">
        <NuxtLink :to="`/part-${part.id}`" class="hover:text-blue-600">
          Part {{ part.id }}: {{ part.title }}
        </NuxtLink>
        <span>/</span>
        <span>Lesson {{ lesson.order }}</span>
      </div>

      <h1 class="text-2xl font-bold text-gray-900">
        {{ lesson.title }}
      </h1>
      <p class="text-gray-600 mt-1">
        {{ lesson.description }}
      </p>
    </div>

    <TabsLessonTabs v-model:active-tab="activeTab">
      <template #theory>
        <TabsTheoryTab :content="lesson.theoryContent" />
      </template>

      <template #demo>
        <TabsDemoTab :title="'Interactive Demo'" :instructions="['Open Chrome DevTools', 'Follow along with the demonstration']">
          <div class="text-center text-gray-500 py-12">
            <p class="mb-2">{{ lesson.demoDescription }}</p>
            <p class="text-sm">Demo component for this lesson will be implemented here</p>
          </div>
        </TabsDemoTab>
      </template>

      <template #exercise>
        <TabsExerciseTab :exercise="lesson.exercise">
          <div class="text-center text-gray-500 py-12">
            Exercise component for this lesson will be implemented here
          </div>
        </TabsExerciseTab>
      </template>
    </TabsLessonTabs>

    <div class="mt-8 pt-6 border-t border-gray-200 flex justify-between">
      <NuxtLink
        v-if="prevLesson"
        :to="`/part-${part.id}/${prevLesson.slug}`"
        class="text-blue-600 hover:text-blue-700 flex items-center gap-1"
      >
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
        </svg>
        {{ prevLesson.title }}
      </NuxtLink>
      <div v-else />

      <NuxtLink
        v-if="nextLesson"
        :to="`/part-${part.id}/${nextLesson.slug}`"
        class="text-blue-600 hover:text-blue-700 flex items-center gap-1"
      >
        {{ nextLesson.title }}
        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7" />
        </svg>
      </NuxtLink>
      <NuxtLink
        v-else-if="partId < curriculum.parts.length"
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

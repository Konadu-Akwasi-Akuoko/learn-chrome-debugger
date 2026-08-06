# Phase 4: Pages & Navigation

## Overview

Create layouts, landing page, part overview pages, and dynamic lesson pages with tab routing.

---

## Step 1: Layout Components

### File: `src/nuxt/app/components/layout/AppHeader.vue`

```vue
<script setup lang="ts">
const route = useRoute();

const breadcrumbs = computed(() => {
  const parts = route.path.split('/').filter(Boolean);
  const items: Array<{ label: string; path: string }> = [
    { label: 'Home', path: '/' }
  ];

  if (parts[0]?.startsWith('part-')) {
    const partId = parts[0].replace('part-', '');
    items.push({ label: `Part ${partId}`, path: `/${parts[0]}` });

    if (parts[1]) {
      items.push({
        label: parts[1].split('-').map(w => w.charAt(0).toUpperCase() + w.slice(1)).join(' '),
        path: route.path
      });
    }
  }

  return items;
});
</script>

<template>
  <header class="sticky top-0 z-50 bg-white border-b border-gray-200">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex items-center justify-between h-16">
        <div class="flex items-center gap-4">
          <NuxtLink to="/" class="flex items-center gap-2">
            <img
              src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/items/poke-ball.png"
              alt="PokeBall"
              class="w-8 h-8"
            />
            <span class="text-xl font-bold text-gray-900">PokeDebug</span>
          </NuxtLink>

          <nav v-if="breadcrumbs.length > 1" class="hidden md:flex items-center gap-2 text-sm">
            <template v-for="(crumb, index) in breadcrumbs" :key="crumb.path">
              <span v-if="index > 0" class="text-gray-400">/</span>
              <NuxtLink
                :to="crumb.path"
                :class="[
                  index === breadcrumbs.length - 1
                    ? 'text-gray-900 font-medium'
                    : 'text-gray-500 hover:text-gray-700'
                ]"
              >
                {{ crumb.label }}
              </NuxtLink>
            </template>
          </nav>
        </div>

        <div class="flex items-center gap-4">
          <a
            href="https://developer.chrome.com/docs/devtools"
            target="_blank"
            rel="noopener noreferrer"
            class="text-sm text-gray-600 hover:text-gray-900"
          >
            DevTools Docs
          </a>
        </div>
      </div>
    </div>
  </header>
</template>
```

### File: `src/nuxt/app/components/layout/AppSidebar.vue`

```vue
<script setup lang="ts">
import { curriculum } from '~/data/curriculum';

const route = useRoute();

function isPartActive(partSlug: string): boolean {
  return route.path.startsWith(`/${partSlug}`);
}

function isLessonActive(partSlug: string, lessonSlug: string): boolean {
  return route.path === `/${partSlug}/${lessonSlug}`;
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
            isPartActive(`part-${part.id}`)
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
          v-if="isPartActive(`part-${part.id}`)"
          class="ml-6 mt-1 space-y-1"
        >
          <NuxtLink
            v-for="lesson in part.lessons"
            :key="lesson.id"
            :to="`/part-${part.id}/${lesson.slug}`"
            :class="[
              'block px-3 py-1.5 rounded-md text-sm transition-colors',
              isLessonActive(`part-${part.id}`, lesson.slug)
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
```

### File: `src/nuxt/app/components/layout/AppFooter.vue`

```vue
<template>
  <footer class="bg-gray-50 border-t border-gray-200 py-6">
    <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div class="flex flex-col md:flex-row items-center justify-between gap-4">
        <div class="text-sm text-gray-500">
          PokeDebug - Learn Chrome DevTools with Pokemon
        </div>

        <div class="flex items-center gap-6 text-sm text-gray-500">
          <a
            href="https://pokeapi.co/"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-gray-700"
          >
            Powered by PokeAPI
          </a>
          <a
            href="https://developer.chrome.com/docs/devtools"
            target="_blank"
            rel="noopener noreferrer"
            class="hover:text-gray-700"
          >
            Chrome DevTools Docs
          </a>
        </div>
      </div>
    </div>
  </footer>
</template>
```

---

## Step 2: Layouts

### File: `src/nuxt/app/layouts/default.vue`

```vue
<template>
  <div class="min-h-screen flex flex-col bg-white">
    <AppHeader />

    <main class="flex-1">
      <slot />
    </main>

    <AppFooter />
  </div>
</template>
```

### File: `src/nuxt/app/layouts/lesson.vue`

```vue
<template>
  <div class="min-h-screen flex flex-col bg-white">
    <AppHeader />

    <div class="flex-1 flex">
      <AppSidebar />

      <main class="flex-1 overflow-y-auto">
        <div class="max-w-4xl mx-auto px-6 py-8">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>
```

---

## Step 3: Landing Page

### File: `src/nuxt/app/pages/index.vue`

```vue
<script setup lang="ts">
import { curriculum } from '~/data/curriculum';

const deepParts = computed(() =>
  curriculum.parts.filter((p) => p.coverage === 'deep')
);

const lightParts = computed(() =>
  curriculum.parts.filter((p) => p.coverage === 'light')
);
</script>

<template>
  <div>
    <section class="bg-gradient-to-br from-blue-600 to-indigo-700 text-white py-20">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div class="flex flex-col md:flex-row items-center gap-12">
          <div class="flex-1">
            <h1 class="text-4xl md:text-5xl font-bold mb-4">
              Master Chrome DevTools
            </h1>
            <p class="text-xl text-blue-100 mb-8">
              {{ curriculum.description }}
            </p>
            <NuxtLink
              to="/part-1"
              class="inline-flex items-center gap-2 bg-white text-blue-600 px-6 py-3 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
            >
              Start Learning
              <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 7l5 5m0 0l-5 5m5-5H6" />
              </svg>
            </NuxtLink>
          </div>

          <div class="flex-shrink-0">
            <img
              src="https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/25.png"
              alt="Pikachu"
              class="w-64 h-64 object-contain drop-shadow-2xl"
            />
          </div>
        </div>
      </div>
    </section>

    <section class="py-16">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-2">
          Core Curriculum
        </h2>
        <p class="text-gray-600 mb-8">
          Deep coverage with 3-5 lessons each, including theory, demos, and hands-on exercises.
        </p>

        <div class="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          <NuxtLink
            v-for="part in deepParts"
            :key="part.id"
            :to="`/part-${part.id}`"
            class="group"
          >
            <BaseCard hoverable class="h-full">
              <div class="flex items-start gap-4">
                <span class="text-4xl">{{ part.icon }}</span>
                <div>
                  <h3 class="font-semibold text-gray-900 group-hover:text-blue-600 transition-colors">
                    Part {{ part.id }}: {{ part.title }}
                  </h3>
                  <p class="text-sm text-gray-600 mt-1">
                    {{ part.description }}
                  </p>
                  <p class="text-xs text-gray-400 mt-2">
                    {{ part.lessons.length }} lessons
                  </p>
                </div>
              </div>
            </BaseCard>
          </NuxtLink>
        </div>
      </div>
    </section>

    <section class="py-16 bg-gray-50">
      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <h2 class="text-2xl font-bold text-gray-900 mb-2">
          Extended Topics
        </h2>
        <p class="text-gray-600 mb-8">
          Light coverage with 1-2 lessons each, perfect for quick reference.
        </p>

        <div class="grid md:grid-cols-3 lg:grid-cols-4 gap-4">
          <NuxtLink
            v-for="part in lightParts"
            :key="part.id"
            :to="`/part-${part.id}`"
            class="group"
          >
            <BaseCard hoverable padding="sm" class="h-full">
              <div class="flex items-center gap-3">
                <span class="text-2xl">{{ part.icon }}</span>
                <div>
                  <h3 class="font-medium text-gray-900 group-hover:text-blue-600 transition-colors text-sm">
                    {{ part.title }}
                  </h3>
                  <p class="text-xs text-gray-400">
                    {{ part.lessons.length }} lesson{{ part.lessons.length > 1 ? 's' : '' }}
                  </p>
                </div>
              </div>
            </BaseCard>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>
```

---

## Step 4: Part Overview Page

### File: `src/nuxt/app/pages/part-[id]/index.vue`

```vue
<script setup lang="ts">
import { curriculum } from '~/data/curriculum';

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
          <BaseCard hoverable>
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
          </BaseCard>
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
```

---

## Step 5: Lesson Page with Tabs

### File: `src/nuxt/app/pages/part-[id]/[lesson].vue`

```vue
<script setup lang="ts">
import { curriculum } from '~/data/curriculum';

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

const activeTab = ref<'theory' | 'demo' | 'exercise'>(
  (route.query.tab as 'theory' | 'demo' | 'exercise') || 'theory'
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

    <LessonTabs v-model:active-tab="activeTab" />

    <div class="mt-6">
      <TheoryTab v-if="activeTab === 'theory'" :content="lesson.theoryContent" />

      <DemoTab v-else-if="activeTab === 'demo'" :description="lesson.demoDescription">
        <div class="text-center text-gray-500 py-12">
          Demo component for this lesson will be implemented here
        </div>
      </DemoTab>

      <ExerciseTab v-else-if="activeTab === 'exercise'" :exercise="lesson.exercise">
        <div class="text-center text-gray-500 py-12">
          Exercise component for this lesson will be implemented here
        </div>
      </ExerciseTab>
    </div>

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
```

---

## Validation Checklist

After completing this phase, verify:

- [ ] Landing page displays all curriculum parts
- [ ] Navigation between parts works correctly
- [ ] Part overview pages show all lessons
- [ ] Lesson pages switch between Theory/Demo/Exercise tabs
- [ ] Tab state persists in URL query parameter
- [ ] Previous/Next lesson navigation works
- [ ] Breadcrumbs display correctly in header
- [ ] Sidebar highlights current part and lesson
- [ ] 404 pages show for invalid part/lesson IDs

---

## Directory Structure After Phase 4

```
src/nuxt/app/
├── components/
│   └── layout/
│       ├── AppHeader.vue
│       ├── AppSidebar.vue
│       └── AppFooter.vue
├── layouts/
│   ├── default.vue
│   └── lesson.vue
└── pages/
    ├── index.vue
    └── part-[id]/
        ├── index.vue
        └── [lesson].vue
```

---

## Next Phase

Proceed to **05-content-exercises.md** to define the curriculum structure and implement Parts 1-7.

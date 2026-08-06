<script setup lang="ts">
import { curriculum } from '../../data/curriculum';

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
            <UiBaseCard hoverable class="h-full">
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
            </UiBaseCard>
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
            <UiBaseCard hoverable padding="sm" class="h-full">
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
            </UiBaseCard>
          </NuxtLink>
        </div>
      </div>
    </section>
  </div>
</template>

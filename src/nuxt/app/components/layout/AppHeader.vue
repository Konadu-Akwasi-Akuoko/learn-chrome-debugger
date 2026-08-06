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

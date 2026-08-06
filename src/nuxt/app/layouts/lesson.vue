<template>
  <div class="min-h-screen flex flex-col bg-white">
    <LayoutAppHeader />

    <div class="flex-1 flex">
      <LayoutAppSidebar />

      <main class="flex-1 overflow-y-auto">
        <div class="max-w-4xl mx-auto px-6 py-8">
          <slot />
        </div>
      </main>
    </div>
  </div>
</template>

<script setup lang="ts">
type TabId = 'theory' | 'demo' | 'exercise';

interface Tab {
  id: TabId;
  label: string;
  disabled?: boolean;
}

interface Props {
  activeTab?: TabId;
  exerciseDisabled?: boolean;
}

const props = withDefaults(defineProps<Props>(), {
  activeTab: 'theory',
  exerciseDisabled: false,
});

const emit = defineEmits<{
  'update:activeTab': [tab: TabId];
}>();

const tabs = computed<Tab[]>(() => [
  { id: 'theory', label: 'Theory' },
  { id: 'demo', label: 'Demo' },
  { id: 'exercise', label: 'Exercise', disabled: props.exerciseDisabled },
]);

const currentTab = ref<TabId>(props.activeTab);

watch(
  () => props.activeTab,
  (newTab) => {
    currentTab.value = newTab;
  }
);

onMounted(() => {
  const hash = window.location.hash.slice(1) as TabId;
  if (['theory', 'demo', 'exercise'].includes(hash)) {
    currentTab.value = hash;
    emit('update:activeTab', hash);
  }
});

function selectTab(tabId: TabId) {
  const tab = tabs.value.find((t) => t.id === tabId);
  if (tab?.disabled) return;

  currentTab.value = tabId;
  emit('update:activeTab', tabId);

  if (import.meta.client) {
    window.history.replaceState(null, '', `#${tabId}`);
  }
}

function getTabClasses(tab: Tab): string[] {
  const isActive = currentTab.value === tab.id;
  const baseClasses = [
    'px-4 py-2 text-sm font-medium rounded-t-lg border-b-2 transition-colors',
  ];

  if (tab.disabled) {
    return [...baseClasses, 'text-gray-400 cursor-not-allowed border-transparent'];
  }

  if (isActive) {
    return [...baseClasses, 'text-blue-600 border-blue-600 bg-white'];
  }

  return [...baseClasses, 'text-gray-600 border-transparent hover:text-gray-900 hover:border-gray-300'];
}
</script>

<template>
  <div>
    <div class="border-b border-gray-200">
      <nav class="flex space-x-4" aria-label="Lesson tabs">
        <button
          v-for="tab in tabs"
          :key="tab.id"
          type="button"
          :disabled="tab.disabled"
          :class="getTabClasses(tab)"
          :aria-current="currentTab === tab.id ? 'page' : undefined"
          @click="selectTab(tab.id)"
        >
          {{ tab.label }}
        </button>
      </nav>
    </div>

    <div class="py-6">
      <div v-show="currentTab === 'theory'">
        <slot name="theory" />
      </div>
      <div v-show="currentTab === 'demo'">
        <slot name="demo" />
      </div>
      <div v-show="currentTab === 'exercise'">
        <slot name="exercise" />
      </div>
    </div>
  </div>
</template>

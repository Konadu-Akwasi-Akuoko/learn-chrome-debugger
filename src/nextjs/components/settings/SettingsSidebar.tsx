'use client';

import { useSettingsStore } from '@/stores/useSettingsStore';

const tabs = [
  { id: 'profile', label: 'Profile', icon: '👤' },
  { id: 'preferences', label: 'Preferences', icon: '⚙️' },
  { id: 'notifications', label: 'Notifications', icon: '🔔' },
];

export function SettingsSidebar() {
  const activeTab = useSettingsStore((state) => state.ui.activeTab);
  const sidebarCollapsed = useSettingsStore((state) => state.ui.sidebarCollapsed);
  const setActiveTab = useSettingsStore((state) => state.setActiveTab);
  const toggleSidebar = useSettingsStore((state) => state.toggleSidebar);

  return (
    <aside
      className={`flex flex-col border-r border-zinc-200 bg-zinc-50 transition-all dark:border-zinc-800 dark:bg-zinc-900 ${
        sidebarCollapsed ? 'w-16' : 'w-64'
      }`}
    >
      <div className="flex items-center justify-between p-4">
        {!sidebarCollapsed && (
          <span className="text-sm font-medium text-zinc-600 dark:text-zinc-400">
            Navigation
          </span>
        )}
        <button
          onClick={toggleSidebar}
          className="rounded p-1.5 text-zinc-500 hover:bg-zinc-200 dark:hover:bg-zinc-800"
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {sidebarCollapsed ? '→' : '←'}
        </button>
      </div>
      <nav className="flex flex-1 flex-col gap-1 p-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-medium transition-colors ${
              activeTab === tab.id
                ? 'border-2 border-zinc-900 bg-zinc-900 text-white dark:border-zinc-100 dark:bg-zinc-100 dark:text-zinc-900'
                : 'border border-transparent text-zinc-600 hover:bg-zinc-100 hover:border-zinc-300 dark:text-zinc-400 dark:hover:bg-zinc-800 dark:hover:border-zinc-600'
            }`}
          >
            <span>{tab.icon}</span>
            {!sidebarCollapsed && <span>{tab.label}</span>}
          </button>
        ))}
      </nav>
    </aside>
  );
}

'use client';

import { useSettingsStore } from '@/stores/useSettingsStore';
import { SettingsHeader } from './SettingsHeader';
import { SettingsSidebar } from './SettingsSidebar';
import { ProfileSection } from './ProfileSection';
import { PreferencesSection } from './PreferencesSection';
import { NotificationsSection } from './NotificationsSection';

export function SettingsPage() {
  const activeTab = useSettingsStore((state) => state.ui.activeTab);

  const renderContent = () => {
    switch (activeTab) {
      case 'profile':
        return <ProfileSection />;
      case 'preferences':
        return <PreferencesSection />;
      case 'notifications':
        return <NotificationsSection />;
      default:
        return <ProfileSection />;
    }
  };

  return (
    <div className="flex h-screen flex-col bg-zinc-100 dark:bg-zinc-950">
      <SettingsHeader />
      <div className="flex flex-1 overflow-hidden">
        <SettingsSidebar />
        <main className="flex-1 overflow-auto p-6">
          <div className="mx-auto max-w-2xl">{renderContent()}</div>
        </main>
      </div>
    </div>
  );
}

export type Theme = 'light' | 'dark' | 'system';
export type NotificationFrequency = 'instant' | 'daily' | 'weekly';

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
}

export interface UserPreferences {
  theme: Theme;
  language: string;
  timezone: string;
}

export interface NotificationSettings {
  email: boolean;
  push: boolean;
  sms: boolean;
  frequency: NotificationFrequency;
}

export interface User {
  profile: UserProfile;
  preferences: UserPreferences;
  notifications: NotificationSettings;
}

export interface SettingsUI {
  sidebarCollapsed: boolean;
  activeTab: string;
}

export interface SettingsState {
  user: User;
  ui: SettingsUI;
}

export interface SettingsActions {
  setName: (name: string) => void;
  setEmail: (email: string) => void;
  setAvatar: (avatar: string) => void;
  setTheme: (theme: Theme) => void;
  setLanguage: (language: string) => void;
  setTimezone: (timezone: string) => void;
  setEmailNotifications: (enabled: boolean) => void;
  setPushNotifications: (enabled: boolean) => void;
  setSmsNotifications: (enabled: boolean) => void;
  setNotificationFrequency: (frequency: NotificationFrequency) => void;
  setActiveTab: (tab: string) => void;
  toggleSidebar: () => void;
}

export type SettingsStore = SettingsState & SettingsActions;

import { create } from 'zustand';
import { devtools } from 'zustand/middleware';
import type {
  SettingsStore,
  Theme,
  NotificationFrequency,
} from '@/types/settings';

const initialState = {
  user: {
    profile: {
      name: 'John Doe',
      email: 'john.doe@example.com',
      avatar: '/avatars/default.png',
    },
    preferences: {
      theme: 'system' as Theme,
      language: 'en',
      timezone: 'America/New_York',
    },
    notifications: {
      email: true,
      push: true,
      sms: false,
      frequency: 'daily' as NotificationFrequency,
    },
  },
  ui: {
    sidebarCollapsed: false,
    activeTab: 'profile',
  },
};

export const useSettingsStore = create<SettingsStore>()(
  devtools(
    (set) => ({
      ...initialState,

      setName: (name) =>
        set(
          (state) => ({
            user: {
              ...state.user,
              profile: { ...state.user.profile, name },
            },
          }),
          false,
          'settings/setName'
        ),

      setEmail: (email) =>
        set(
          (state) => ({
            user: {
              ...state.user,
              profile: { ...state.user.profile, email },
            },
          }),
          false,
          'settings/setEmail'
        ),

      setAvatar: (avatar) =>
        set(
          (state) => ({
            user: {
              ...state.user,
              profile: { ...state.user.profile, avatar },
            },
          }),
          false,
          'settings/setAvatar'
        ),

      setTheme: (theme) =>
        set(
          (state) => ({
            user: {
              ...state.user,
              preferences: { ...state.user.preferences, theme },
            },
          }),
          false,
          'settings/setTheme'
        ),

      setLanguage: (language) =>
        set(
          (state) => ({
            user: {
              ...state.user,
              preferences: { ...state.user.preferences, language },
            },
          }),
          false,
          'settings/setLanguage'
        ),

      setTimezone: (timezone) =>
        set(
          (state) => ({
            user: {
              ...state.user,
              preferences: { ...state.user.preferences, timezone },
            },
          }),
          false,
          'settings/setTimezone'
        ),

      setEmailNotifications: (email) =>
        set(
          (state) => ({
            user: {
              ...state.user,
              notifications: { ...state.user.notifications, email },
            },
          }),
          false,
          'settings/setEmailNotifications'
        ),

      setPushNotifications: (push) =>
        set(
          (state) => ({
            user: {
              ...state.user,
              notifications: { ...state.user.notifications, push },
            },
          }),
          false,
          'settings/setPushNotifications'
        ),

      setSmsNotifications: (sms) =>
        set(
          (state) => ({
            user: {
              ...state.user,
              notifications: { ...state.user.notifications, sms },
            },
          }),
          false,
          'settings/setSmsNotifications'
        ),

      setNotificationFrequency: (frequency) =>
        set(
          (state) => ({
            user: {
              ...state.user,
              notifications: { ...state.user.notifications, frequency },
            },
          }),
          false,
          'settings/setNotificationFrequency'
        ),

      setActiveTab: (activeTab) =>
        set(
          { ui: { ...initialState.ui, activeTab } },
          false,
          'settings/setActiveTab'
        ),

      toggleSidebar: () =>
        set(
          (state) => ({
            ui: { ...state.ui, sidebarCollapsed: !state.ui.sidebarCollapsed },
          }),
          false,
          'settings/toggleSidebar'
        ),
    }),
    { name: 'SettingsStore' }
  )
);

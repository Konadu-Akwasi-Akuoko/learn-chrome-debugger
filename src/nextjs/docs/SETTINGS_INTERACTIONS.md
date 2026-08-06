# Settings Page - Interaction Guide

This document details all 12 interactions on the Settings page, their state changes, and debugging tips for Chrome DevTools.

## Store Structure

```typescript
interface SettingsState {
  user: {
    profile: { name, email, avatar }
    preferences: { theme, language, timezone }
    notifications: { email, push, sms, frequency }
  }
  ui: { sidebarCollapsed, activeTab }
}
```

---

## Profile Section

### 1. Edit Name
- **Element**: Text input in Profile card (enable editing first)
- **Action**: Type in the input field
- **State Change**: `user.profile.name` updates in real-time
- **Action Name**: `settings/setName`
- **Debugging Tips**:
  - Set breakpoint in `stores/useSettingsStore.ts` at the `setName` action
  - Watch `state.user.profile.name` in Redux DevTools
  - Use conditional breakpoint: `name.length > 10` to pause only on long names

### 2. Edit Email
- **Element**: Email input in Profile card
- **Action**: Type in the input field
- **State Change**: `user.profile.email` updates in real-time
- **Action Name**: `settings/setEmail`
- **Debugging Tips**:
  - The component has local `validationErrors` state for email format
  - Compare Zustand state vs local React state in DevTools
  - Set breakpoint on `handleEmailChange` to see validation logic

### 3. Click Avatar to Change
- **Element**: Avatar option buttons (1-4 circles)
- **Action**: Click any avatar option
- **State Change**: `user.profile.avatar` changes to selected avatar path
- **Action Name**: `settings/setAvatar`
- **Debugging Tips**:
  - Avatar buttons only visible when edit mode is enabled
  - Track `isEditing` local state vs `avatar` global state

---

## Preferences Section

### 4. Toggle Theme
- **Element**: Theme toggle buttons (Light/Dark/System)
- **Action**: Click any theme option
- **State Change**: `user.preferences.theme` changes to 'light', 'dark', or 'system'
- **Action Name**: `settings/setTheme`
- **Debugging Tips**:
  - State change is immediate - no async behavior
  - Good example for stepping through synchronous Zustand updates

### 5. Select Language
- **Element**: Language dropdown select
- **Action**: Select a language option
- **State Change**: `user.preferences.language` changes to selected language code
- **Action Name**: `settings/setLanguage`

### 6. Select Timezone
- **Element**: Timezone dropdown select
- **Action**: Select a timezone option
- **State Change**: `user.preferences.timezone` changes to selected timezone
- **Action Name**: `settings/setTimezone`

---

## Notifications Section

### 7. Toggle Email Notifications
- **Element**: Toggle switch for "Email Notifications"
- **Action**: Click the toggle
- **State Change**: `user.notifications.email` toggles between true/false
- **Action Name**: `settings/setEmailNotifications`

### 8. Toggle Push Notifications
- **Element**: Toggle switch for "Push Notifications"
- **Action**: Click the toggle
- **State Change**: `user.notifications.push` toggles between true/false
- **Action Name**: `settings/setPushNotifications`

### 9. Toggle SMS Notifications
- **Element**: Toggle switch for "SMS Notifications"
- **Action**: Click the toggle
- **State Change**: `user.notifications.sms` toggles between true/false
- **Action Name**: `settings/setSmsNotifications`

### 10. Change Notification Frequency
- **Element**: Radio button group (Instant/Daily/Weekly)
- **Action**: Click any frequency option
- **State Change**: `user.notifications.frequency` changes to selected value
- **Action Name**: `settings/setNotificationFrequency`

---

## Sidebar Section

### 11. Click Sidebar Tab
- **Element**: Navigation tabs (Profile/Preferences/Notifications)
- **Action**: Click any tab
- **State Change**: `ui.activeTab` changes to tab id
- **Action Name**: `settings/setActiveTab`

### 12. Toggle Sidebar Collapse
- **Element**: Arrow button in sidebar header
- **Action**: Click the collapse/expand button
- **State Change**: `ui.sidebarCollapsed` toggles between true/false
- **Action Name**: `settings/toggleSidebar`

---

## Local State Examples

| State | Component | Purpose |
|-------|-----------|---------|
| `isEditing` | ProfileSection | Toggles edit mode for profile fields |
| `validationErrors` | ProfileSection | Stores form validation error messages |

---

## DevTools Exercises

1. **Time-Travel Debugging**: Make several changes, then use Redux DevTools to jump to previous states
2. **Action Filtering**: Filter actions by `settings/` prefix to see only settings-related changes
3. **State Diff**: Click on any action to see what changed (diff view)
4. **Breakpoint Challenge**: Set a conditional breakpoint that only pauses when theme is set to 'dark'

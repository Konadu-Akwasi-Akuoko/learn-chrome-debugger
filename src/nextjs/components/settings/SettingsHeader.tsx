'use client';

import Link from 'next/link';
import { useSettingsStore } from '@/stores/useSettingsStore';

export function SettingsHeader() {
  const name = useSettingsStore((state) => state.user.profile.name);
  const avatar = useSettingsStore((state) => state.user.profile.avatar);

  return (
    <header className="flex items-center justify-between border-b border-zinc-200 bg-white px-6 py-4 dark:border-zinc-800 dark:bg-zinc-900">
      <div>
        <h1 className="text-xl font-semibold text-zinc-900 dark:text-zinc-100">
          Settings
        </h1>
        <p className="text-sm text-zinc-500 dark:text-zinc-400">
          Manage your account settings and preferences
        </p>
      </div>
      <div className="flex items-center gap-4">
        <Link
          href="/"
          className="rounded-lg border border-zinc-300 bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 hover:border-zinc-400 hover:bg-zinc-200 dark:border-zinc-600 dark:bg-zinc-800 dark:text-zinc-300 dark:hover:bg-zinc-700"
        >
          Back to Home
        </Link>
        <span className="text-sm font-medium text-zinc-700 dark:text-zinc-300">
          {name}
        </span>
        <div className="flex h-10 w-10 items-center justify-center rounded-full bg-zinc-200 text-sm font-medium text-zinc-600 dark:bg-zinc-700 dark:text-zinc-300">
          {name.charAt(0).toUpperCase()}
        </div>
      </div>
    </header>
  );
}

/**
 * Part 6: Application Panel - Bug Definitions
 *
 * These bugs teach students to debug storage issues.
 */

import type { BugDefinition } from '../../types/exercise';

export const part6Bugs: BugDefinition[] = [
  {
    id: 'bug-6-1',
    lessonId: '6-1',
    name: 'Corrupted localStorage',
    description:
      'The favorites list does not load because localStorage contains malformed JSON.',
    category: 'state',
    difficulty: 'beginner',
    hints: [
      'Open Application panel > Local Storage',
      'Find the "favorites" key',
      'Check if the JSON is valid - look for missing brackets',
    ],
    solution:
      'The JSON has a missing closing bracket. Fix the JSON or delete the corrupted entry.',
    affectedCode: 'exercises/part-6/StorageOverviewExercise.vue',
  },
];

export interface BugInjector {
  inject: () => void;
  cleanup: () => void;
}

export function createBugInjector(bugId: string): BugInjector {
  switch (bugId) {
    case 'bug-6-1':
      return createCorruptedStorageBug();
    default:
      return { inject: () => {}, cleanup: () => {} };
  }
}

/**
 * Bug 6-1: Corrupted localStorage
 * Writes malformed JSON to localStorage that breaks parsing
 */
function createCorruptedStorageBug(): BugInjector {
  const STORAGE_KEY = 'pokedebug-favorites';
  let originalValue: string | null = null;

  return {
    inject: () => {
      // Save original value for cleanup
      originalValue = localStorage.getItem(STORAGE_KEY);

      // Write corrupted JSON (missing closing bracket)
      const corruptedData = '[{"id":25,"name":"Pikachu"},{"id":6,"name":"Charizard"';
      localStorage.setItem(STORAGE_KEY, corruptedData);

      console.log('[PokéDebug] Loading favorites from localStorage...');

      // Try to parse - this will fail
      try {
        const favorites = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        console.log('[PokéDebug] Favorites:', favorites);
      } catch (err) {
        console.error('[PokéDebug] Failed to load favorites!');
        console.error('[PokéDebug] SyntaxError:', (err as Error).message);
      }

      console.info('[PokéDebug] Check Application > Local Storage > ' + window.location.origin);
      console.info('[PokéDebug] Look at the "pokedebug-favorites" key');
    },
    cleanup: () => {
      // Restore original or set valid data
      if (originalValue !== null) {
        localStorage.setItem(STORAGE_KEY, originalValue);
      } else {
        // Set valid empty array
        localStorage.setItem(STORAGE_KEY, '[]');
      }
      console.log('[PokéDebug] localStorage restored to valid state');
    },
  };
}

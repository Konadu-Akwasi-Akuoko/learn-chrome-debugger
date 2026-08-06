/**
 * Part 5: Performance Panel - Bug Definitions
 *
 * These bugs teach students to profile performance and identify bottlenecks.
 */

import type { BugDefinition } from '../../types/exercise';

export const part5Bugs: BugDefinition[] = [
  {
    id: 'bug-5-1',
    lessonId: '5-1',
    name: 'Synchronous Blocking',
    description:
      'A data processing function uses synchronous operations that block the main thread.',
    category: 'performance',
    difficulty: 'advanced',
    hints: [
      'Record a performance profile during page load',
      'Look for long yellow bars in the Main thread',
      'Click the long task to see which function is slow',
    ],
    solution:
      'The function uses a synchronous loop with heavy computation. Convert to async or use Web Workers.',
    affectedCode: 'exercises/part-5/PerformanceRecordingExercise.vue',
  },
];

export interface BugInjector {
  inject: () => void;
  cleanup: () => void;
}

export function createBugInjector(bugId: string): BugInjector {
  switch (bugId) {
    case 'bug-5-1':
      return createSyncBlockingBug();
    default:
      return { inject: () => {}, cleanup: () => {} };
  }
}

/**
 * Bug 5-1: Synchronous Blocking
 * Performs heavy computation that blocks the main thread
 */
function createSyncBlockingBug(): BugInjector {
  return {
    inject: () => {
      console.log('[PokéDebug] Starting Pokemon stat calculations...');
      console.warn('[PokéDebug] This may cause jank - open Performance panel and record!');

      // Intentionally blocking operation
      const startTime = performance.now();

      // Simulate heavy computation (calculating "damage" for many battles)
      let totalDamage = 0;
      const iterations = 5_000_000;

      for (let i = 0; i < iterations; i++) {
        // Simulate damage calculation
        const attack = Math.floor(Math.random() * 100) + 50;
        const defense = Math.floor(Math.random() * 80) + 30;
        const level = Math.floor(Math.random() * 100) + 1;
        const damage = Math.floor(((2 * level / 5 + 2) * attack / defense) / 50) + 2;
        totalDamage += damage;
      }

      const endTime = performance.now();
      const duration = (endTime - startTime).toFixed(2);

      console.log(`[PokéDebug] Calculated ${iterations.toLocaleString()} battles`);
      console.log(`[PokéDebug] Total damage: ${totalDamage.toLocaleString()}`);
      console.error(`[PokéDebug] Blocked main thread for ${duration}ms!`);
      console.info('[PokéDebug] Check Performance panel - look for long yellow task in Main thread');
    },
    cleanup: () => {
      console.log('[PokéDebug] Performance bug disabled');
    },
  };
}

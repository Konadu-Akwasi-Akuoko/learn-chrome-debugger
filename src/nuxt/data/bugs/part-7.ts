/**
 * Part 7: Memory Panel - Bug Definitions
 *
 * These bugs teach students to detect memory leaks using heap snapshots.
 */

import type { BugDefinition } from '../../types/exercise';

export const part7Bugs: BugDefinition[] = [
  {
    id: 'bug-7-1',
    lessonId: '7-1',
    name: 'Event Listener Leak',
    description:
      'Event listeners are not removed when navigating, causing memory to grow unbounded.',
    category: 'performance',
    difficulty: 'advanced',
    hints: [
      'Take an initial heap snapshot',
      'Navigate to another page and back',
      'Take a second snapshot and compare',
      'Look for growing arrays of listeners',
    ],
    solution:
      'Event listeners are added but not cleaned up on unmount. Add removeEventListener in cleanup.',
    affectedCode: 'exercises/part-7/HeapSnapshotsExercise.vue',
  },
];

export interface BugInjector {
  inject: () => void;
  cleanup: () => void;
}

export function createBugInjector(bugId: string): BugInjector {
  switch (bugId) {
    case 'bug-7-1':
      return createEventListenerLeakBug();
    default:
      return { inject: () => {}, cleanup: () => {} };
  }
}

/**
 * Bug 7-1: Event Listener Memory Leak
 * Adds event listeners that are never removed, causing memory growth
 */
function createEventListenerLeakBug(): BugInjector {
  // Store references for cleanup
  const leakedListeners: Array<{ type: string; handler: EventListener }> = [];
  const leakedData: unknown[] = [];
  let intervalId: number | null = null;

  return {
    inject: () => {
      console.log('[PokéDebug] Simulating component mount/unmount cycle...');
      console.warn('[PokéDebug] Take a heap snapshot before and after to see the leak!');

      // Simulate a leaky component that adds listeners without cleanup
      function simulateLeakyMount() {
        // Create a large object that should be garbage collected
        const pokemonData = {
          id: Math.floor(Math.random() * 1000),
          name: 'LeakyMon',
          stats: new Array(10000).fill(0).map(() => Math.random()),
          timestamp: Date.now(),
        };

        // The leak: event listener holds reference to large object
        const handler = () => {
          // This closure captures pokemonData, preventing GC
          console.log('[PokéDebug] Scroll detected, data size:', pokemonData.stats.length);
        };

        // Add listener without ever removing it
        window.addEventListener('scroll', handler);
        leakedListeners.push({ type: 'scroll', handler });
        leakedData.push(pokemonData);
      }

      // Simulate multiple mount cycles (like navigating back and forth)
      let mountCount = 0;
      intervalId = window.setInterval(() => {
        simulateLeakyMount();
        mountCount++;
        console.log(`[PokéDebug] Simulated mount #${mountCount} - listeners: ${leakedListeners.length}`);

        if (mountCount >= 10) {
          if (intervalId) window.clearInterval(intervalId);
          console.error(`[PokéDebug] Leaked ${leakedListeners.length} event listeners!`);
          console.info('[PokéDebug] Take another heap snapshot and compare to see retained objects');
        }
      }, 500);
    },
    cleanup: () => {
      // Stop the interval
      if (intervalId) {
        window.clearInterval(intervalId);
        intervalId = null;
      }

      // Remove all leaked listeners
      leakedListeners.forEach(({ type, handler }) => {
        window.removeEventListener(type, handler);
      });

      const count = leakedListeners.length;
      leakedListeners.length = 0;
      leakedData.length = 0;

      console.log(`[PokéDebug] Cleaned up ${count} leaked event listeners`);
      console.log('[PokéDebug] Memory leak bug disabled');
    },
  };
}

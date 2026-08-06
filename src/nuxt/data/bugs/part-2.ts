/**
 * Part 2: Network Panel - Bug Definitions
 *
 * These bugs teach students to inspect network requests and diagnose API issues.
 */

import type { BugDefinition } from '../../types/exercise';

export const part2Bugs: BugDefinition[] = [
  {
    id: 'bug-2-1',
    lessonId: '2-1',
    name: 'Typo in API URL',
    description:
      'The Pokemon fetch request has a typo in the endpoint URL, causing a 404 error.',
    category: 'network',
    difficulty: 'beginner',
    hints: [
      'Look for red requests in the Network panel',
      'Check the Request URL in the Headers tab',
      'The endpoint has "pokmon" instead of "pokemon"',
    ],
    solution:
      'Fix the typo in the API URL from /api/pokmon to /api/pokemon.',
    affectedCode: 'exercises/part-2/NetworkBasicsExercise.vue',
  },
  {
    id: 'bug-2-2',
    lessonId: '2-2',
    name: 'Missing Cache Headers',
    description:
      'One API request is much slower than others because it lacks caching.',
    category: 'network',
    difficulty: 'intermediate',
    hints: [
      'Sort Network requests by Time column',
      'Compare response headers of fast vs slow requests',
      'Look for Cache-Control header differences',
    ],
    solution:
      'The slow request is missing cache headers. Adding Cache-Control improves response time.',
    affectedCode: 'exercises/part-2/NetworkFilteringExercise.vue',
  },
];

export interface BugInjector {
  inject: () => void;
  cleanup: () => void;
}

export function createBugInjector(bugId: string): BugInjector {
  switch (bugId) {
    case 'bug-2-1':
      return createTypoUrlBug();
    case 'bug-2-2':
      return createSlowRequestBug();
    default:
      return { inject: () => {}, cleanup: () => {} };
  }
}

/**
 * Bug 2-1: Typo in API URL
 * Makes a request to a misspelled endpoint, causing a 404
 */
function createTypoUrlBug(): BugInjector {
  let abortController: AbortController | null = null;

  return {
    inject: () => {
      abortController = new AbortController();

      // The bug: typo in "pokemon" -> "pokmon"
      const buggyUrl = '/api/pokmon/25';
      const correctUrl = '/api/pokemon/25';

      console.log('[PokéDebug] Fetching Pikachu data...');

      // Make the buggy request (will 404)
      fetch(buggyUrl, { signal: abortController.signal })
        .then((res) => {
          if (!res.ok) {
            console.error(`[PokéDebug] Request failed: ${res.status} ${res.statusText}`);
            console.error(`[PokéDebug] URL was: ${buggyUrl}`);
          }
          return res.json();
        })
        .catch((err) => {
          if (err.name !== 'AbortError') {
            console.error('[PokéDebug] Fetch error:', err.message);
          }
        });

      // Also make correct requests for comparison
      fetch(correctUrl, { signal: abortController.signal })
        .then((res) => res.json())
        .then((data) => {
          console.log('[PokéDebug] Correct endpoint works:', data.name || 'Pikachu');
        })
        .catch(() => {});
    },
    cleanup: () => {
      if (abortController) {
        abortController.abort();
        abortController = null;
      }
      console.log('[PokéDebug] Network bug disabled');
    },
  };
}

/**
 * Bug 2-2: Slow Request
 * Simulates a slow request by adding artificial delay
 */
function createSlowRequestBug(): BugInjector {
  let timeoutIds: number[] = [];

  return {
    inject: () => {
      console.log('[PokéDebug] Making multiple API requests...');

      // Fast requests (cached)
      const fastEndpoints = [
        '/api/pokemon/1',
        '/api/pokemon/4',
        '/api/pokemon/7',
      ];

      fastEndpoints.forEach((url, i) => {
        fetch(url)
          .then((res) => res.json())
          .then((data) => {
            console.log(`[PokéDebug] Fast request ${i + 1} complete: ${data.name || 'Pokemon'}`);
          })
          .catch(() => {});
      });

      // Slow request - simulated with setTimeout before fetch
      const slowRequestId = window.setTimeout(() => {
        console.warn('[PokéDebug] Starting slow request (no cache)...');
        fetch('/api/pokemon/150')
          .then((res) => res.json())
          .then((data) => {
            console.log(`[PokéDebug] Slow request complete: ${data.name || 'Mewtwo'}`);
          })
          .catch(() => {});
      }, 2500); // 2.5 second delay to simulate slow response

      timeoutIds.push(slowRequestId);

      console.info('[PokéDebug] Hint: Sort by Time column to find the slow request');
    },
    cleanup: () => {
      timeoutIds.forEach((id) => window.clearTimeout(id));
      timeoutIds = [];
      console.log('[PokéDebug] Slow request simulation disabled');
    },
  };
}

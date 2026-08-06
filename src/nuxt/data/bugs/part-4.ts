/**
 * Part 4: Sources Panel - Bug Definitions
 *
 * These bugs teach students to use breakpoints and step through code.
 */

import type { BugDefinition } from '../../types/exercise';

export const part4Bugs: BugDefinition[] = [
  {
    id: 'bug-4-1',
    lessonId: '4-1',
    name: 'Off-by-One Error',
    description:
      'A loop starts at index 1 instead of 0, skipping the first Pokemon in the list.',
    category: 'logic',
    difficulty: 'intermediate',
    hints: [
      'Set a breakpoint inside the for loop',
      'Watch the loop counter variable i',
      'Notice the loop starts at 1, not 0',
    ],
    solution:
      'Change for(let i = 1...) to for(let i = 0...) to include the first element.',
    affectedCode: 'exercises/part-4/BreakpointsExercise.vue',
  },
];

export interface BugInjector {
  inject: () => void;
  cleanup: () => void;
}

export function createBugInjector(bugId: string): BugInjector {
  switch (bugId) {
    case 'bug-4-1':
      return createOffByOneBug();
    default:
      return { inject: () => {}, cleanup: () => {} };
  }
}

/**
 * Bug 4-1: Off-by-One Error
 * Processes a Pokemon array but skips the first element
 */
function createOffByOneBug(): BugInjector {
  return {
    inject: () => {
      const pokemonTeam = [
        { id: 1, name: 'Bulbasaur', hp: 45 },
        { id: 4, name: 'Charmander', hp: 39 },
        { id: 7, name: 'Squirtle', hp: 44 },
        { id: 25, name: 'Pikachu', hp: 35 },
        { id: 133, name: 'Eevee', hp: 55 },
      ];

      console.log('[PokéDebug] Processing Pokemon team...');
      console.log('[PokéDebug] Team has', pokemonTeam.length, 'members');

      // The bug: loop starts at 1 instead of 0
      const processedTeam: string[] = [];

      // This is the buggy code students need to debug with breakpoints
      // eslint-disable-next-line @typescript-eslint/prefer-for-of
      for (let i = 1; i < pokemonTeam.length; i++) {
        const pokemon = pokemonTeam[i];
        processedTeam.push(`${pokemon.name} (HP: ${pokemon.hp})`);
        console.log(`[PokéDebug] Processed: ${pokemon.name}`);
      }

      console.log('[PokéDebug] Processed team:', processedTeam);
      console.warn(
        `[PokéDebug] Expected ${pokemonTeam.length} Pokemon, but only processed ${processedTeam.length}`
      );
      console.info('[PokéDebug] Hint: Set a breakpoint in the loop and watch the "i" variable');
    },
    cleanup: () => {
      console.clear();
      console.log('[PokéDebug] Off-by-one bug disabled');
    },
  };
}

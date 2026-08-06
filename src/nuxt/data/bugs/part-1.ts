/**
 * Part 1: Console Panel - Bug Definitions
 *
 * These bugs teach students to use console.log, filtering, and utilities.
 */

import type { BugDefinition } from '../../types/exercise';

export const part1Bugs: BugDefinition[] = [
  {
    id: 'bug-1-1',
    lessonId: '1-1',
    name: 'Wrong Variable Reference',
    description:
      'The console.log statement references an undefined variable instead of the actual Pokemon list.',
    category: 'logic',
    difficulty: 'beginner',
    hints: [
      'Check what variable name is being logged',
      'Compare it to the actual data variable name',
      'The data is stored in "pokemonList" not "pokemon"',
    ],
    solution:
      'Change console.log(pokemon) to console.log(pokemonList) to reference the correct variable.',
    affectedCode: 'exercises/part-1/ConsoleBasicsExercise.vue',
  },
  {
    id: 'bug-1-2',
    lessonId: '1-2',
    name: 'Hidden TypeError',
    description:
      'A TypeError is buried among many info and warning logs, making it hard to spot without filtering.',
    category: 'logic',
    difficulty: 'beginner',
    hints: [
      'Use the log level filter in the Console',
      'Select "Errors" to filter out noise',
      'Look for TypeError: Cannot read property of undefined',
    ],
    solution:
      'Filter console to "Errors" only to reveal the hidden TypeError about accessing undefined.',
    affectedCode: 'exercises/part-1/ConsoleFilteringExercise.vue',
  },
  {
    id: 'bug-1-3',
    lessonId: '1-3',
    name: 'Data Extraction Challenge',
    description:
      'Students must use $0 and copy() to extract Pokemon data from a selected element.',
    category: 'logic',
    difficulty: 'intermediate',
    hints: [
      'Select the Pokemon card element in Elements panel first',
      'In Console, $0 references your selected element',
      'Use $0.dataset to access data attributes',
      'copy($0.dataset) copies the data to clipboard',
    ],
    solution:
      'Select element in DOM, then use copy($0.dataset) in Console to extract the data.',
    affectedCode: 'exercises/part-1/ConsoleUtilitiesExercise.vue',
  },
];

/**
 * Bug injection functions for Part 1 exercises
 * These are called by exercise components when bug is enabled
 */

export interface BugInjector {
  inject: () => void;
  cleanup: () => void;
}

/**
 * TODO: Implement the bug injection logic
 *
 * This function should return an object with inject() and cleanup() methods.
 * - inject(): Activates the bug (e.g., logs wrong variable, floods console)
 * - cleanup(): Removes the bug effects
 *
 * @param bugId - The bug identifier (bug-1-1, bug-1-2, bug-1-3)
 */
export function createBugInjector(bugId: string): BugInjector {
  switch (bugId) {
    case 'bug-1-1':
      return createWrongVariableBug();
    case 'bug-1-2':
      return createHiddenErrorBug();
    case 'bug-1-3':
      return createDataExtractionBug();
    default:
      return { inject: () => {}, cleanup: () => {} };
  }
}

/**
 * Bug 1-1: Wrong Variable Reference
 * Demonstrates logging an undefined variable instead of the actual data
 */
function createWrongVariableBug(): BugInjector {
  return {
    inject: () => {
      const pokemonList = [
        { id: 1, name: 'Bulbasaur', type: 'grass' },
        { id: 4, name: 'Charmander', type: 'fire' },
        { id: 7, name: 'Squirtle', type: 'water' },
      ];

      // The bug: referencing undefined 'pokemon' instead of 'pokemonList'
      const pokemon = undefined;

      console.log('[PokéDebug] Fetching Pokemon data...');
      console.log('[PokéDebug] Pokemon list:', pokemon); // Bug: logs undefined
      console.log('[PokéDebug] Expected 3 Pokemon, got:', pokemon?.length ?? 0);

      // Store correct data for comparison
      console.info('[DEBUG] Correct variable is "pokemonList":', pokemonList);
    },
    cleanup: () => {
      console.clear();
      console.log('[PokéDebug] Bug disabled - console cleared');
    },
  };
}

/**
 * Bug 1-2: Hidden TypeError
 * Floods console with realistic logs, hides a TypeError in the middle
 */
function createHiddenErrorBug(): BugInjector {
  const pokemonNames = [
    'Pikachu', 'Charizard', 'Mewtwo', 'Gengar', 'Eevee',
    'Snorlax', 'Dragonite', 'Gyarados', 'Alakazam', 'Machamp',
  ];

  return {
    inject: () => {
      // Pre-error noise (25 logs)
      for (let i = 0; i < 25; i++) {
        const pokemon = pokemonNames[i % pokemonNames.length];
        if (i % 5 === 0) {
          console.warn(`[PokéAPI] Rate limit approaching: ${80 + i}% used`);
        } else if (i % 7 === 0) {
          console.info(`[Cache] Hit for pokemon/${pokemon.toLowerCase()}`);
        } else {
          console.log(`[PokéDebug] Loading ${pokemon} stats...`);
        }
      }

      // The hidden error - buried in the middle
      const undefinedPokemon: { name?: string } | undefined = undefined;
      try {
        const name = undefinedPokemon!.name;
        console.log(name);
      } catch {
        console.error(
          'TypeError: Cannot read properties of undefined (reading "name")\n' +
          '    at loadPokemonDetails (pokemon-service.js:47)\n' +
          '    at async fetchTeamData (team-loader.js:23)'
        );
      }

      // Post-error noise (25 more logs)
      for (let i = 0; i < 25; i++) {
        const pokemon = pokemonNames[(i + 5) % pokemonNames.length];
        if (i % 4 === 0) {
          console.warn(`[Memory] Heap usage: ${45 + i}MB`);
        } else if (i % 6 === 0) {
          console.info(`[Router] Navigation to /pokemon/${i + 1}`);
        } else {
          console.log(`[PokéDebug] Rendered ${pokemon} card`);
        }
      }
    },
    cleanup: () => {
      console.clear();
      console.log('[PokéDebug] Console noise cleared');
    },
  };
}

/**
 * Bug 1-3: Data Extraction Challenge
 * Sets up an element with data attributes for $0 extraction practice
 */
function createDataExtractionBug(): BugInjector {
  const ELEMENT_ID = 'pokedebug-extraction-target';

  function createCardElement(): HTMLDivElement {
    const card = document.createElement('div');
    card.id = ELEMENT_ID;
    card.className = 'pokemon-card extraction-target';
    card.dataset.pokemonId = '25';
    card.dataset.pokemonName = 'Pikachu';
    card.dataset.pokemonType = 'electric';
    card.dataset.pokemonHp = '35';
    card.dataset.pokemonAttack = '55';
    card.dataset.pokemonDefense = '40';

    // Build card structure using safe DOM methods
    const header = document.createElement('div');
    header.className = 'card-header';
    header.textContent = 'Pikachu #25';

    const body = document.createElement('div');
    body.className = 'card-body';
    const typeP = document.createElement('p');
    typeP.textContent = 'Type: Electric';
    const statsP = document.createElement('p');
    statsP.textContent = 'HP: 35 | ATK: 55 | DEF: 40';
    body.appendChild(typeP);
    body.appendChild(statsP);

    const footer = document.createElement('div');
    footer.className = 'card-footer';
    footer.textContent = 'Select this element, then use $0.dataset in Console';

    card.appendChild(header);
    card.appendChild(body);
    card.appendChild(footer);

    card.style.cssText = `
      border: 2px dashed #f59e0b;
      padding: 1rem;
      margin: 1rem 0;
      border-radius: 8px;
      background: #fefce8;
    `;

    return card;
  }

  return {
    inject: () => {
      const existingEl = document.getElementById(ELEMENT_ID);
      if (existingEl) return;

      const card = createCardElement();
      const main = document.querySelector('main') || document.body;
      main.prepend(card);

      console.log('[PokéDebug] Extraction target created. Select the yellow card and use $0.dataset');
    },
    cleanup: () => {
      const el = document.getElementById(ELEMENT_ID);
      if (el) {
        el.remove();
        console.log('[PokéDebug] Extraction target removed');
      }
    },
  };
}

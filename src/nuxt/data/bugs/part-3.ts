/**
 * Part 3: Elements Panel - Bug Definitions
 *
 * These bugs teach students to inspect and debug DOM/CSS issues.
 */

import type { BugDefinition } from '../../types/exercise';

export const part3Bugs: BugDefinition[] = [
  {
    id: 'bug-3-1',
    lessonId: '3-1',
    name: 'Hidden Element',
    description:
      'A Pokemon card is not visible because it has display: none applied.',
    category: 'rendering',
    difficulty: 'beginner',
    hints: [
      'Use Cmd/Ctrl + F to search for the Pokemon name in Elements',
      'Check the Styles panel for the selected element',
      'Look for display: none or visibility: hidden',
    ],
    solution:
      'Find the element in DOM, uncheck display: none in Styles panel to reveal it.',
    affectedCode: 'exercises/part-3/DomInspectionExercise.vue',
  },
];

export interface BugInjector {
  inject: () => void;
  cleanup: () => void;
}

export function createBugInjector(bugId: string): BugInjector {
  switch (bugId) {
    case 'bug-3-1':
      return createHiddenElementBug();
    default:
      return { inject: () => {}, cleanup: () => {} };
  }
}

/**
 * Bug 3-1: Hidden Element
 * Creates a Pokemon card that is hidden with display: none
 */
function createHiddenElementBug(): BugInjector {
  const ELEMENT_ID = 'pokedebug-hidden-pokemon';
  const STYLE_ID = 'pokedebug-hidden-style';

  return {
    inject: () => {
      // Check if already exists
      if (document.getElementById(ELEMENT_ID)) return;

      // Create a hidden Pokemon card
      const card = document.createElement('div');
      card.id = ELEMENT_ID;
      card.className = 'pokemon-card hidden-target';
      card.dataset.pokemonName = 'Gengar';

      const title = document.createElement('h3');
      title.textContent = 'Gengar #94';

      const info = document.createElement('p');
      info.textContent = 'Type: Ghost/Poison';

      card.appendChild(title);
      card.appendChild(info);

      // Add inline styles that make it visible when not hidden
      card.style.cssText = `
        padding: 1rem;
        margin: 1rem 0;
        border-radius: 8px;
        background: #6b21a8;
        color: white;
      `;

      // Add the hiding CSS via stylesheet
      const style = document.createElement('style');
      style.id = STYLE_ID;
      style.textContent = `
        #${ELEMENT_ID} {
          display: none !important;
        }
      `;
      document.head.appendChild(style);

      // Insert the card
      const main = document.querySelector('main') || document.body;
      main.prepend(card);

      console.log('[PokéDebug] A Pokemon card should be visible, but it is not...');
      console.log('[PokéDebug] Search for "Gengar" in the Elements panel');
    },
    cleanup: () => {
      const el = document.getElementById(ELEMENT_ID);
      const style = document.getElementById(STYLE_ID);
      if (el) el.remove();
      if (style) style.remove();
      console.log('[PokéDebug] Hidden element bug disabled');
    },
  };
}

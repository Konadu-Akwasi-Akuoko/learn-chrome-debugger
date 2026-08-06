/**
 * Bug definitions for all curriculum exercises
 * Each bug can be toggled on/off via useBugToggle composable
 */

import type { BugDefinition } from '../../types/exercise';
import { part1Bugs } from './part-1';
import { part2Bugs } from './part-2';
import { part3Bugs } from './part-3';
import { part4Bugs } from './part-4';
import { part5Bugs } from './part-5';
import { part6Bugs } from './part-6';
import { part7Bugs } from './part-7';

export const allBugs: BugDefinition[] = [
  ...part1Bugs,
  ...part2Bugs,
  ...part3Bugs,
  ...part4Bugs,
  ...part5Bugs,
  ...part6Bugs,
  ...part7Bugs,
];

export function getBugById(bugId: string): BugDefinition | undefined {
  return allBugs.find((bug) => bug.id === bugId);
}

export function getBugsByLesson(lessonId: string): BugDefinition[] {
  return allBugs.filter((bug) => bug.lessonId === lessonId);
}

export function getBugsByCategory(category: BugDefinition['category']): BugDefinition[] {
  return allBugs.filter((bug) => bug.category === category);
}

export {
  part1Bugs,
  part2Bugs,
  part3Bugs,
  part4Bugs,
  part5Bugs,
  part6Bugs,
  part7Bugs,
};

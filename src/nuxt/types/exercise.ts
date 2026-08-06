/**
 * Exercise and curriculum type definitions
 */

export type BugCategory =
  | "network"
  | "state"
  | "rendering"
  | "performance"
  | "async"
  | "logic";

export type Difficulty = "beginner" | "intermediate" | "advanced";

export interface BugDefinition {
  id: string;
  lessonId: string;
  name: string;
  description: string;
  category: BugCategory;
  difficulty: Difficulty;
  hints: string[];
  solution: string;
  affectedCode: string;
}

export interface ExerciseHint {
  id: string;
  text: string;
  order: number;
  revealedAt?: string;
}

export interface ExerciseSolution {
  explanation: string;
  steps: string[];
  codeSnippet?: string;
}

export interface ExerciseState {
  id: string;
  lessonId: string;
  bugId: string;
  isCompleted: boolean;
  hintsRevealed: number;
  startedAt: string;
  completedAt?: string;
}

export interface Exercise {
  id: string;
  title: string;
  description: string;
  objective: string;
  objectives: string[];
  difficulty: Difficulty;
  bugId: string;
  hints: ExerciseHint[];
  solution: ExerciseSolution;
}

export type CoverageLevel = 'deep' | 'light';

export interface Lesson {
  id: string;
  partId: string;
  title: string;
  slug: string;
  order: number;
  description: string;
  objectives: string[];
  theoryContent: string;
  demoDescription: string;
  exercise: Exercise;
}

export interface Part {
  id: number;
  title: string;
  description: string;
  icon: string;
  coverage: CoverageLevel;
  lessons: Lesson[];
}

export interface Curriculum {
  title: string;
  description: string;
  parts: Part[];
}

export interface LessonProgress {
  lessonId: string;
  theoryCompleted: boolean;
  demoCompleted: boolean;
  exerciseCompleted: boolean;
}

export interface PartProgress {
  partId: string;
  lessons: LessonProgress[];
}

export interface UserProgress {
  id: string;
  parts: PartProgress[];
  lastAccessedLesson?: string;
  updatedAt: string;
}

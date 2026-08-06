import type { ExerciseState } from "../../../types";

interface ExerciseStates {
  [exerciseId: string]: ExerciseState;
}

const STORAGE_KEY = "pokedebug-exercise-states";

/**
 * Composable for tracking exercise progress
 */
export function useExerciseState(exerciseId: string, lessonId: string, bugId: string) {
  const exerciseStates = useState<ExerciseStates>("exercise-states", () => ({}));

  onMounted(() => {
    if (import.meta.client) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          exerciseStates.value = JSON.parse(stored);
        } catch {
          exerciseStates.value = {};
        }
      }
    }
  });

  const state = computed<ExerciseState>(() => {
    return (
      exerciseStates.value[exerciseId] ?? {
        id: exerciseId,
        lessonId,
        bugId,
        isCompleted: false,
        hintsRevealed: 0,
        startedAt: new Date().toISOString(),
      }
    );
  });

  function updateState(updates: Partial<ExerciseState>) {
    exerciseStates.value = {
      ...exerciseStates.value,
      [exerciseId]: {
        ...state.value,
        ...updates,
      },
    };
    persistState();
  }

  function revealHint() {
    updateState({
      hintsRevealed: state.value.hintsRevealed + 1,
    });
  }

  function markCompleted() {
    updateState({
      isCompleted: true,
      completedAt: new Date().toISOString(),
    });
  }

  function reset() {
    updateState({
      isCompleted: false,
      hintsRevealed: 0,
      startedAt: new Date().toISOString(),
      completedAt: undefined,
    });
  }

  function persistState() {
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(exerciseStates.value));
    }
  }

  const isCompleted = computed(() => state.value.isCompleted);
  const hintsRevealed = computed(() => state.value.hintsRevealed);

  return {
    state,
    isCompleted,
    hintsRevealed,
    revealHint,
    markCompleted,
    reset,
  };
}

/**
 * Composable for managing all exercise states globally
 */
export function useExerciseStates() {
  const exerciseStates = useState<ExerciseStates>("exercise-states", () => ({}));

  onMounted(() => {
    if (import.meta.client) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          exerciseStates.value = JSON.parse(stored);
        } catch {
          exerciseStates.value = {};
        }
      }
    }
  });

  const completedCount = computed(() => {
    return Object.values(exerciseStates.value).filter((s) => s.isCompleted).length;
  });

  const totalCount = computed(() => Object.keys(exerciseStates.value).length);

  function getState(exerciseId: string): ExerciseState | undefined {
    return exerciseStates.value[exerciseId];
  }

  function isCompleted(exerciseId: string): boolean {
    return exerciseStates.value[exerciseId]?.isCompleted ?? false;
  }

  function resetAll() {
    exerciseStates.value = {};
    if (import.meta.client) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  function getCompletedByLesson(lessonId: string): ExerciseState[] {
    return Object.values(exerciseStates.value).filter(
      (s) => s.lessonId === lessonId && s.isCompleted
    );
  }

  return {
    states: exerciseStates,
    completedCount,
    totalCount,
    getState,
    isCompleted,
    resetAll,
    getCompletedByLesson,
  };
}

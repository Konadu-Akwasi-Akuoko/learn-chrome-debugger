interface BugToggleState {
  [lessonId: string]: boolean;
}

const STORAGE_KEY = "pokedebug-bug-toggles";

/**
 * Composable for toggling bugs on/off per exercise
 * Persists state to localStorage
 */
export function useBugToggle(lessonId: string) {
  const bugStates = useState<BugToggleState>("bug-toggle-states", () => ({}));

  onMounted(() => {
    if (import.meta.client) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          bugStates.value = JSON.parse(stored);
        } catch {
          bugStates.value = {};
        }
      }
    }
  });

  const isBugEnabled = computed(() => bugStates.value[lessonId] ?? true);

  function toggleBug() {
    bugStates.value = {
      ...bugStates.value,
      [lessonId]: !isBugEnabled.value,
    };
    persistState();
  }

  function enableBug() {
    bugStates.value = {
      ...bugStates.value,
      [lessonId]: true,
    };
    persistState();
  }

  function disableBug() {
    bugStates.value = {
      ...bugStates.value,
      [lessonId]: false,
    };
    persistState();
  }

  function persistState() {
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bugStates.value));
    }
  }

  return {
    isBugEnabled,
    toggleBug,
    enableBug,
    disableBug,
  };
}

/**
 * Composable for managing all bug toggles globally
 */
export function useBugToggles() {
  const bugStates = useState<BugToggleState>("bug-toggle-states", () => ({}));

  onMounted(() => {
    if (import.meta.client) {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        try {
          bugStates.value = JSON.parse(stored);
        } catch {
          bugStates.value = {};
        }
      }
    }
  });

  function isEnabled(lessonId: string): boolean {
    return bugStates.value[lessonId] ?? true;
  }

  function resetAll() {
    bugStates.value = {};
    if (import.meta.client) {
      localStorage.removeItem(STORAGE_KEY);
    }
  }

  function enableAll(lessonIds: string[]) {
    const newState: BugToggleState = {};
    lessonIds.forEach((id) => {
      newState[id] = true;
    });
    bugStates.value = newState;
    if (import.meta.client) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(bugStates.value));
    }
  }

  return {
    states: bugStates,
    isEnabled,
    resetAll,
    enableAll,
  };
}

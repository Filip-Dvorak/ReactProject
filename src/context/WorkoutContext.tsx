import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import type { WorkoutSession, Exercise, Set } from "../types/workout.types";

interface WorkoutContextValue {
  sessions: WorkoutSession[];
  library: Exercise[];
  currentSession: WorkoutSession | null;
  startSession: () => void;
  addExerciseToSession: (exercise: Exercise) => void;
  addSetToExercise: (exerciseId: string, set: Omit<Set, "id">) => void;
  finishSession: () => void;
  cancelSession: () => void;
  removeSession: (id: string) => void;
  addToLibrary: (exercise: Exercise) => void;
  removeFromLibrary: (id: string) => void;
}

const WorkoutContext = createContext<WorkoutContextValue | undefined>(undefined);

export function WorkoutProvider({ children }: { children: ReactNode }) {
  const [sessions, setSessions] = useState<WorkoutSession[]>(() => {
    try {
      const saved = localStorage.getItem("gym-sessions");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [library, setLibrary] = useState<Exercise[]>(() => {
    try {
      const saved = localStorage.getItem("gym-library");
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [currentSession, setCurrentSession] = useState<WorkoutSession | null>(null);

  useEffect(() => {
    localStorage.setItem("gym-sessions", JSON.stringify(sessions));
  }, [sessions]);

  useEffect(() => {
    localStorage.setItem("gym-library", JSON.stringify(library));
  }, [library]);

  const startSession = () => {
    setCurrentSession({
      id: Date.now().toString(),
      date: new Date().toISOString(),
      exercises: []
    });
  };

  const addExerciseToSession = (exercise: Exercise) => {
    if (!currentSession) return;
    setCurrentSession({
      ...currentSession,
      exercises: [
        ...currentSession.exercises,
        { exerciseId: exercise.id, exerciseName: exercise.name, sets: [] }
      ]
    });
  };

  const addSetToExercise = (exerciseId: string, set: Omit<Set, "id">) => {
    if (!currentSession) return;
    setCurrentSession({
      ...currentSession,
      exercises: currentSession.exercises.map(ex => 
        ex.exerciseId === exerciseId 
          ? { ...ex, sets: [...ex.sets, { ...set, id: Date.now().toString() }] }
          : ex
      )
    });
  };

  const finishSession = () => {
    if (!currentSession || currentSession.exercises.length === 0) return;
    setSessions(prev => [currentSession, ...prev]);
    setCurrentSession(null);
  };

  const cancelSession = () => setCurrentSession(null);

  const removeSession = (id: string) => {
    setSessions(prev => prev.filter(s => s.id !== id));
  };

  const addToLibrary = (exercise: Exercise) => {
    setLibrary(prev => {
      if (prev.find(e => e.id === exercise.id)) return prev;
      return [...prev, exercise];
    });
  };

  const removeFromLibrary = (id: string) => {
    setLibrary(prev => prev.filter(e => e.id !== id));
  };

  const value = useMemo(
    () => ({
      sessions,
      library,
      currentSession,
      startSession,
      addExerciseToSession,
      addSetToExercise,
      finishSession,
      cancelSession,
      removeSession,
      addToLibrary,
      removeFromLibrary,
    }),
    [sessions, library, currentSession]
  );

  return (
    <WorkoutContext.Provider value={value}>
      {children}
    </WorkoutContext.Provider>
  );
}

export function useWorkoutContext() {
  const context = useContext(WorkoutContext);
  if (!context) {
    throw new Error("useWorkoutContext must be used within a WorkoutProvider");
  }
  return context;
}

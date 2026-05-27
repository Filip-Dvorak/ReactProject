import type { WorkoutSession } from "../types/workout.types";

export const calculateSessionVolume = (session: WorkoutSession): number => {
  return session.exercises.reduce((total, ex) => {
    return total + ex.sets.reduce((exTotal, set) => exTotal + set.reps * set.weight, 0);
  }, 0);
};

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString('cs-CZ', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit'
  });
};

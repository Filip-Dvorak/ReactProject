export interface Exercise {
  id: string;
  name: string;
  target: string;
  equipment: string;
  bodyPart: string;
  gifUrl?: string;
  videoUrl?: string;
  instructions?: string[];
}

export interface Set {
  id: string;
  reps: number;
  weight: number;
}

export interface ExerciseLog {
  exerciseId: string;
  exerciseName: string;
  sets: Set[];
}

export interface WorkoutSession {
  id: string;
  date: string;
  exercises: ExerciseLog[];
}

import { describe, it, expect } from 'vitest';
import { calculateSessionVolume } from './workoutUtils';
import type { WorkoutSession } from '../types/workout.types';

const session: WorkoutSession = {
  id: '1',
  date: '2024-01-01T10:00:00',
  exercises: [
    {
      exerciseId: 'ex1',
      exerciseName: 'Bench Press',
      sets: [
        { id: 's1', reps: 10, weight: 80 }, // 800
        { id: 's2', reps: 8,  weight: 85 }, // 680
      ],
    },
    {
      exerciseId: 'ex2',
      exerciseName: 'Squat',
      sets: [
        { id: 's3', reps: 5, weight: 100 }, // 500
      ],
    },
  ],
};

describe('calculateSessionVolume', () => {
  it('správně spočítá celkový objem tréninku', () => {
    const result = calculateSessionVolume(session);
    expect(result).toBe(1980); // 800 + 680 + 500
  });

  it('vrátí 0 pro session bez cviků', () => {
    const emptySession: WorkoutSession = { id: '2', date: '2024-01-01T10:00:00', exercises: [] };
    expect(calculateSessionVolume(emptySession)).toBe(0);
  });
});

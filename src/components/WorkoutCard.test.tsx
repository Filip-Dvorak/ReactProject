import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, it, expect, vi } from 'vitest';
import type { WorkoutSession } from '../types/workout.types';
import { WorkoutCard } from './WorkoutCard';

const session: WorkoutSession = {
  id: 'abc123',
  date: '2024-01-01T10:00:00',
  exercises: [
    {
      exerciseId: 'ex1',
      exerciseName: 'Bench Press',
      sets: [
        { id: 's1', reps: 10, weight: 80 }, // 800
        { id: 's2', reps: 5,  weight: 100 }, // 500
      ],
    },
  ],
};

describe('WorkoutCard', () => {
  it('zobrazí název cviku', () => {
    render(<WorkoutCard session={session} onDelete={() => {}} />);
    expect(screen.getByText('Bench Press')).toBeInTheDocument();
  });

  it('zobrazí správný celkový objem', () => {
    render(<WorkoutCard session={session} onDelete={() => {}} />);
    expect(screen.getByText(/1300kg/)).toBeInTheDocument(); // 800 + 500
  });

  it('zavolá onDelete se správným id při kliknutí na X', async () => {
    const handleDelete = vi.fn();
    render(<WorkoutCard session={session} onDelete={handleDelete} />);

    await userEvent.click(screen.getByRole('button'));

    expect(handleDelete).toHaveBeenCalledWith('abc123');
    expect(handleDelete).toHaveBeenCalledTimes(1);
  });
});

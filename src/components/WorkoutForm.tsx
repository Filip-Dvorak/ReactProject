import { useState } from "react";
import styles from "../pages/AddWorkout.module.css";
import type { Exercise } from "../types/workout.types";


type SetEntry = {
  id: string;
  reps: number;
  weight: number;
};

type SessionExercise = {
  exerciseId: string;
  exerciseName: string;
  sets: SetEntry[];
};

type Session = {
  exercises: SessionExercise[];
};

type Props = {
  library: Exercise[];
  currentSession: Session;
  onAddExercise: (exercise: Exercise) => void;
  onAddSet: (exerciseId: string, set: { reps: number; weight: number }) => void;
  onFinish: () => void;
  onCancel: () => void;
};

export function WorkoutForm({ library, currentSession, onAddExercise, onAddSet, onFinish, onCancel }: Props) {
  const [selectedExId, setSelectedExId] = useState("");
  const [reps, setReps] = useState(10);
  const [weight, setWeight] = useState(60);

  const handleAddExercise = () => {
    const ex = library.find(e => e.id === selectedExId);
    if (ex) {
      onAddExercise(ex);
      setSelectedExId("");
    }
  };

  return (
    <div className={styles.sessionPanel}>
      <div className={styles.controls}>
        <select
          value={selectedExId}
          onChange={(e) => setSelectedExId(e.target.value)}
          className={styles.select}
        >
          <option value="">-- Add Exercise from Library --</option>
          {library.map(ex => (
            <option key={ex.id} value={ex.id}>{ex.name}</option>
          ))}
        </select>
        <button onClick={handleAddExercise} disabled={!selectedExId} className={styles.addExBtn}>
          Add to Session
        </button>
      </div>

      <div className={styles.exercisesList}>
        {currentSession.exercises.map((ex, idx) => (
          <div key={ex.exerciseId + idx} className={styles.exerciseLog}>
            <h4>{ex.exerciseName}</h4>
            <div className={styles.setInputs}>
              <label>Reps:</label>
              <input type="number" value={reps} onChange={(e) => setReps(Number(e.target.value))} />
              <label>Weight:</label>
              <input type="number" value={weight} onChange={(e) => setWeight(Number(e.target.value))} />
              <button
                onClick={() => onAddSet(ex.exerciseId, { reps, weight })}
                className={styles.addSetBtn}
              >
                Add Set
              </button>
            </div>
            <ul className={styles.setsDisplay}>
              {ex.sets.map((s, i) => (
                <li key={s.id}>Set {i + 1}: {s.reps} x {s.weight}kg</li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className={styles.sessionFooter}>
        <button onClick={onFinish} className={styles.saveBtn}>Finish & Save Workout</button>
        <button onClick={onCancel} className={styles.cancelBtn}>Cancel Session</button>
      </div>
    </div>
  );
}

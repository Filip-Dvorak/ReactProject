import { useState } from "react";
import { useWorkoutContext } from "../context/WorkoutContext";
import styles from "./AddWorkout.module.css";

const AddWorkout = () => {
  const { 
    library, 
    currentSession, 
    startSession, 
    addExerciseToSession, 
    addSetToExercise, 
    finishSession, 
    cancelSession 
  } = useWorkoutContext();

  const [selectedExId, setSelectedExId] = useState("");
  const [reps, setReps] = useState(10);
  const [weight, setWeight] = useState(60);

  if (!currentSession) {
    return (
      <div className="page-content">
        <h2>New Workout Session</h2>
        <div className={styles.startPanel}>
          <p>Ready to hit the weights?</p>
          <button onClick={startSession} className={styles.mainBtn}>Start New Workout</button>
        </div>
      </div>
    );
  }

  const handleAddExercise = () => {
    const ex = library.find(e => e.id === selectedExId);
    if (ex) {
      addExerciseToSession(ex);
      setSelectedExId("");
    }
  };

  return (
    <div className="page-content">
      <h2>Active Session</h2>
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
                  onClick={() => addSetToExercise(ex.exerciseId, { reps, weight })}
                  className={styles.addSetBtn}
                >
                  Add Set
                </button>
              </div>
              <ul className={styles.setsDisplay}>
                {ex.sets.map((s, i) => (
                  <li key={s.id}>Set {i+1}: {s.reps} x {s.weight}kg</li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className={styles.sessionFooter}>
          <button onClick={finishSession} className={styles.saveBtn}>Finish & Save Workout</button>
          <button onClick={cancelSession} className={styles.cancelBtn}>Cancel Session</button>
        </div>
      </div>
    </div>
  );
};

export default AddWorkout;

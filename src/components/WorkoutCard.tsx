import type { WorkoutSession } from "../types/workout.types";
import { calculateSessionVolume, formatDate } from "../utils/workoutUtils";
import styles from "./WorkoutCard.module.css";

interface Props {
  session: WorkoutSession;
  onDelete: (id: string) => void;
}

const WorkoutCard = ({ session, onDelete }: Props) => {
  return (
    <div className={styles.card}>
      <div className={styles.header}>
        <h3>Workout Session</h3>
        <button onClick={() => onDelete(session.id)} className={styles.deleteBtn}>
          X
        </button>
      </div>
      <p className={styles.date}>{formatDate(session.date)}</p>
      
      {session.exercises.map((ex, exIdx) => (
        <div key={ex.exerciseId + exIdx} className={styles.exerciseSection}>
          <h4 className={styles.exName}>{ex.exerciseName}</h4>
          <ul className={styles.setList}>
            {ex.sets.map((set, setIdx) => (
              <li key={set.id}>
                Set {setIdx + 1}: {set.reps} x {set.weight}kg
              </li>
            ))}
          </ul>
        </div>
      ))}

      <div className={styles.footer}>
        <strong>Total Volume: {calculateSessionVolume(session)}kg</strong>
      </div>
    </div>
  );
};

export default WorkoutCard;

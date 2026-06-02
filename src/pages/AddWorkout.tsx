import { WorkoutForm } from "../components/WorkoutForm";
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

  return (
    <div className="page-content">
      <h2>Active Session</h2>
      <WorkoutForm
        library={library}
        currentSession={currentSession}
        onAddExercise={addExerciseToSession}
        onAddSet={addSetToExercise}
        onFinish={finishSession}
        onCancel={cancelSession}
      />
    </div>
  );
};

export default AddWorkout;

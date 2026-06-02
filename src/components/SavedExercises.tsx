import styles from "../pages/ExerciseLibrary.module.css";

type Exercise = {
  id: string;
  name: string;
};

type Props = {
  library: Exercise[];
  onPreview: (ex: Exercise) => void;
  onRemove: (id: string) => void;
};

export function SavedExercises({ library, onPreview, onRemove }: Props) {
  return (
    <>
      <h3>My Saved Exercises</h3>
      <div className={styles.libraryGrid}>
        {library.map(ex => (
          <div key={ex.id} className={styles.libraryCard}>
            <h4>{ex.name}</h4>
            <div className={styles.cardActions}>
              <button onClick={() => onPreview(ex)} className={styles.previewBtn}>Preview</button>
              <button onClick={() => onRemove(ex.id)} className={styles.removeBtn}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}

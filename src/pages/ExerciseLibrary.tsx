import { useState } from "react";
import { fetchExerciseById } from "../api/exercises";
import { useExercises } from "../hooks/useExercises";
import { useWorkoutContext } from "../context/WorkoutContext";
import styles from "./ExerciseLibrary.module.css";

const ExerciseLibrary = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeSearch, setActiveSearch] = useState("");
  const [previewEx, setPreviewEx] = useState<any | null>(null);
  const [previewLoading, setPreviewLoading] = useState(false);
  
  const { library, addToLibrary, removeFromLibrary } = useWorkoutContext();

  const { data: results, isLoading: loading } = useExercises(activeSearch);

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveSearch(searchTerm);
  };

  const handlePreview = async (ex: any) => {
    setPreviewLoading(true);
    setPreviewEx(ex); // Show basic info first
    try {
      const fullData = await fetchExerciseById(ex.id);
      setPreviewEx(fullData);
    } catch (err) {
      console.error("Error fetching full exercise details:", err);
    } finally {
      setPreviewLoading(false);
    }
  };

  return (
    <div className="page-content">
      <h2>Exercise Library</h2>
      
      <div className={styles.searchSection}>
        <form onSubmit={handleSearch} className={styles.searchForm}>
          <input 
            type="text" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search exercises (e.g. squat)"
            className={styles.searchInput}
          />
          <button type="submit" className={styles.searchBtn}>Search</button>
        </form>

        {loading && <p>Searching...</p>}
        
        <div className={styles.resultsList}>
          {results?.slice(0, 5).map(ex => (
            <div key={ex.id} className={styles.resultItem}>
              <span>{ex.name}</span>
              <div className={styles.resultActions}>
                <button onClick={() => handlePreview(ex)} className={styles.previewBtn}>Info</button>
                <button onClick={() => addToLibrary(ex)} className={styles.addBtn}>
                  {library.find(e => e.id === ex.id) ? "Added" : "Save"}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {previewEx && (
        <div className={styles.modal} onClick={() => setPreviewEx(null)}>
          <div className={styles.modalContent} onClick={e => e.stopPropagation()}>
            <h3>{previewEx.name}</h3>
            {previewLoading && <p className={styles.loadingText}>Loading full details...</p>}
            
            <p><strong>Target:</strong> {previewEx.target}</p>
            <p><strong>Equipment:</strong> {previewEx.equipment}</p>
            
            <div className={styles.mediaContainer}>
              {previewEx.videoUrl && (
                <div className={styles.mediaItem}>
                  <h5>Video Demonstration:</h5>
                  <div className={styles.videoWrapper}>
                    <iframe 
                      src={previewEx.videoUrl.replace('watch?v=', 'embed/')} 
                      title={previewEx.name}
                      frameBorder="0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    ></iframe>
                  </div>
                </div>
              )}
            </div>

            <div className={styles.instructions}>
              <h5>Instructions:</h5>
              <ol>
                {previewEx.instructions?.map((step: string, i: number) => <li key={i}>{step}</li>)}
              </ol>
            </div>
            <button onClick={() => setPreviewEx(null)} className={styles.closeBtn}>Close</button>
          </div>
        </div>
      )}

      <h3>My Saved Exercises</h3>
      <div className={styles.libraryGrid}>
        {library.map(ex => (
          <div key={ex.id} className={styles.libraryCard}>
            <h4>{ex.name}</h4>
            <div className={styles.cardActions}>
              <button onClick={() => handlePreview(ex)} className={styles.previewBtn}>Preview</button>
              <button onClick={() => removeFromLibrary(ex.id)} className={styles.removeBtn}>Remove</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default ExerciseLibrary;

import { WorkoutCard } from "../components/WorkoutCard";
import { useWorkoutContext } from "../context/WorkoutContext";

const Dashboard = () => {
  const { sessions, removeSession } = useWorkoutContext();

  return (
    <div className="page-content">
      <h2>Recent Sessions</h2>
      <div className="workout-list">
        {sessions.length === 0 ? (
          <p>No workouts logged yet. Hit the gym!</p>
        ) : (
          sessions.map((session) => (
            <WorkoutCard 
              key={session.id} 
              session={session} 
              onDelete={removeSession} 
            />
          ))
        )}
      </div>
    </div>
  );
};

export default Dashboard;

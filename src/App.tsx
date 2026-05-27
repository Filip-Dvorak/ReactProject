import { NavLink, Navigate, Route, Routes } from "react-router-dom";
import Dashboard from "./pages/Dashboard";
import AddWorkout from "./pages/AddWorkout";
import ExerciseLibrary from "./pages/ExerciseLibrary";

import styles from "./App.module.css";

function App() {
  return (
    <div className={styles.appContainer}>
      <header className={styles.header}>
        <h1>Gym Tracker</h1>
        <nav className={styles.nav}>
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
          >
            Dashboard
          </NavLink>

          <NavLink
            to="/add"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
          >
            Log Workout
          </NavLink>

          <NavLink
            to="/library"
            className={({ isActive }) =>
              `${styles.navLink} ${isActive ? styles.active : ""}`
            }
          >
            Library
          </NavLink>
        </nav>
      </header>

      <main className={styles.main}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/add" element={<AddWorkout />} />
          <Route path="/library" element={<ExerciseLibrary />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>

      <footer className={styles.footer}>
        <p>4IT427 Gym Project - © 2026</p>
      </footer>
    </div>
  );
}

export default App;

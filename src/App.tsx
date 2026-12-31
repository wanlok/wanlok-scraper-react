import { HashRouter, Navigate, Route, Routes } from "react-router-dom";
import { SnapshotPage } from "./components/SnapshotPage";
import { TaskListPage } from "./components/TaskListPage";
import { TaskPage } from "./components/TaskPage";

// HashRouter: the phone's server only serves "/", so routes live after the "#".
export const App = () => {
  return (
    <HashRouter>
      <main>
        <Routes>
          <Route path="/" element={<TaskListPage />} />
          <Route path="/tasks/new/:tab?" element={<TaskPage />} />
          <Route path="/tasks/:id/:tab?" element={<TaskPage />} />
          <Route
            path="/tasks/:id/snapshots/:position"
            element={<SnapshotPage />}
          />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
    </HashRouter>
  );
};

import { Link } from "react-router-dom";
import { colours } from "../colours";
import { useLocalTasks } from "../hooks/useLocalTasks";
import { useTasks } from "../hooks/useTasks";
import { useOfflineMode } from "../utils/offlineMode";
import { BottomBar } from "./BottomBar";
import { WButton } from "./WButton";
import { WLoading } from "./WLoading";

interface TaskRow {
  id: string;
  name: string;
  url: string;
  local: boolean;
}

interface TaskListProps {
  rows: TaskRow[];
}

const TaskList = ({ rows }: TaskListProps) => {
  if (rows.length === 0) {
    return null;
  }

  return (
    <ul>
      {rows.map((row) => {
        return (
          <li key={row.id}>
            <Link to={`/tasks/${row.id}`}>
              <strong>{row.name}</strong>
              {row.local && <small> Local</small>}
              <div>{row.url}</div>
            </Link>
          </li>
        );
      })}
    </ul>
  );
};

export const TaskListPage = () => {
  const { localTasks } = useLocalTasks();
  const { tasks, loading, error, reload } = useTasks();
  const offline = useOfflineMode();

  const rows: TaskRow[] = [
    ...localTasks.map((localTask) => {
      return {
        id: localTask.id,
        name: localTask.fields.name || "Untitled task",
        url: localTask.fields.url,
        local: true,
      };
    }),
    ...tasks.map((task) => {
      return { id: task.id, name: task.name, url: task.url, local: false };
    }),
  ];

  let message: string | undefined;
  if (offline) {
    message = "Server offline, showing locally saved tasks only";
  } else if (error) {
    message = `Error: ${error}`;
  }

  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100dvh" }}
    >
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          backgroundColor: colours.grey,
        }}
      >
        <Link to="/tasks/new">Add task</Link>
      </div>
      {loading && <WLoading />}
      {!loading && (offline || !error) && rows.length === 0 && (
        <p>No tasks yet.</p>
      )}
      <TaskList rows={rows} />
      <BottomBar
        role={!offline && error ? "alert" : "status"}
        message={message}
        left={
          <WButton
            loading={loading}
            onClick={() => {
              reload();
            }}
          >
            Connect
          </WButton>
        }
      />
    </div>
  );
};

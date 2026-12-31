import { useNavigate } from "react-router-dom";
import { colours } from "../colours";
import { useLocalTasks } from "../hooks/useLocalTasks";
import { useTasks } from "../hooks/useTasks";
import { useOfflineMode } from "../utils/offlineMode";
import { BottomBar } from "./BottomBar";
import { TopBar } from "./TopBar";
import { WButton } from "./WButton";
import { WLoading } from "./WLoading";
import { WTable } from "./WTable";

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
  const navigate = useNavigate();

  return (
    <WTable
      columns={["Name", "URL"]}
      rows={rows.map((row) => {
        return {
          key: row.id,
          marker: row.local && (
            <span
              role="img"
              aria-label="Saved locally"
              title="Saved locally"
              style={{
                display: "block",
                width: 16,
                height: 16,
                backgroundColor: colours.blue,
                clipPath: "polygon(0 0, 100% 0, 0 100%)",
              }}
            />
          ),
          cells: [row.name, row.url],
          actions: [
            {
              label: "Details",
              onClick: () => {
                navigate(`/tasks/${row.id}`);
              },
            },
          ],
        };
      })}
    />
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
      <TopBar
        asNavigationBar
        leftLinks={[{ to: "/", label: "Tasks" }]}
        rightLinks={[
          { to: "/tasks/new", label: "Add Task" },
          { to: "/settings", label: "Settings" },
        ]}
      />
      {loading && <WLoading />}
      {!loading && (offline || !error) && rows.length === 0 && (
        <p>No tasks yet.</p>
      )}
      {!loading && <TaskList rows={rows} />}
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

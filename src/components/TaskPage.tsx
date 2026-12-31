import { useState } from "react";
import { Navigate, useNavigate, useParams } from "react-router-dom";
import { colours } from "../colours";
import { useLocalTasks } from "../hooks/useLocalTasks";
import { useTask } from "../hooks/useTask";
import { useTemplates } from "../hooks/useTemplates";
import type { Snapshot, TaskInput } from "../types";
import { useOfflineMode } from "../utils/offlineMode";
import { BottomBar } from "./BottomBar";
import { ErrorMessage } from "./ErrorMessage";
import { Loading } from "./Loading";
import { Separator } from "./Separator";
import { TabList } from "./TabList";
import { TabPanel } from "./TabPanel";
import { TaskForm } from "./TaskForm";
import { TaskSnapshotList } from "./TaskSnapshotList";
import { TopBar } from "./TopBar";
import { WButton } from "./WButton";

type Tab = "snapshots" | "definition";

export const TaskPage = () => {
  const { id, tab: tabParam } = useParams();
  const navigate = useNavigate();
  const { localTasks, save: saveLocal, remove: removeLocal } = useLocalTasks();
  const localTask = localTasks.find((item) => {
    return item.id === id;
  });
  const offline = useOfflineMode();
  const defaultTab: Tab = id === undefined ? "definition" : "snapshots";
  const basePath = id ? `/tasks/${id}` : "/tasks/new";
  const validTab: Tab | undefined =
    tabParam === "definition" || tabParam === "snapshots"
      ? tabParam
      : undefined;
  const tab: Tab = validTab ?? defaultTab;
  const tabs: { value: Tab; label: string }[] = [
    { value: "snapshots", label: "Snapshots" },
    { value: "definition", label: "Definition" },
  ];
  const {
    task,
    loading,
    error,
    fields,
    setFields,
    save,
    saving,
    saveError,
    remove,
    removing,
    removeError,
    run,
    running,
    runError,
  } = useTask(localTask ? undefined : id, localTask?.fields);

  const [draftSnapshots, setDraftSnapshots] = useState<Snapshot[]>([]);
  const {
    templates,
    add: addTemplate,
    remove: removeTemplate,
  } = useTemplates();

  const handleRun = async () => {
    const snapshot = await run();
    if (snapshot && !task) {
      setDraftSnapshots((previous) => [snapshot, ...previous]);
    }
  };

  const handleSubmit = async (input: TaskInput) => {
    if (offline && !task) {
      saveLocal(fields, localTask?.id);
      navigate("/");
      return;
    }
    if (await save(input)) {
      if (localTask) {
        removeLocal(localTask.id);
      }
      navigate("/");
    }
  };

  const handleDelete = async () => {
    if (localTask) {
      removeLocal(localTask.id);
      navigate("/");
      return;
    }
    if (await remove()) {
      navigate("/");
    }
  };

  if (!validTab) {
    return <Navigate to={`${basePath}/${defaultTab}`} replace />;
  }

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <ErrorMessage error={error} />;
  }

  let runMessage: string | undefined;
  if (runError) {
    runMessage = `Error: ${runError}`;
  } else if (offline) {
    runMessage = "Server offline. Run needs the server.";
  }

  return (
    <div
      style={{ display: "flex", flexDirection: "column", minHeight: "100dvh" }}
    >
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          position: "sticky",
          top: 0,
          backgroundColor: colours.white,
        }}
      >
        <TopBar
          asNavigationBar
          leftLinks={[
            { to: "/", label: "Tasks" },
            {
              to: `${basePath}/${tab}`,
              label: task?.name || fields.name || "New Task",
            },
          ]}
        />
        <TabList
          id="task"
          tabs={tabs}
          value={tab}
          onChange={(value) => navigate(`${basePath}/${value}`)}
        />
        <Separator />
      </div>
      <TabPanel
        id="task"
        value={tab}
        style={{ flex: 1, display: "flex", flexDirection: "column" }}
      >
        {tab === "snapshots" ? (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            <TaskSnapshotList
              taskId={task?.id}
              snapshots={task ? (task.snapshots ?? []) : draftSnapshots}
            />
            <BottomBar
              role={runError ? "alert" : "status"}
              message={runMessage}
              left={
                <WButton
                  loading={running}
                  disabled={offline}
                  onClick={handleRun}
                >
                  Run
                </WButton>
              }
            />
          </div>
        ) : (
          <TaskForm
            task={task ?? undefined}
            fields={fields}
            onFieldsChange={setFields}
            onSubmit={handleSubmit}
            submitting={saving}
            error={saveError ?? removeError}
            onDelete={task || localTask ? handleDelete : undefined}
            deleting={removing}
            templates={templates}
            onSaveTemplate={() => addTemplate(fields)}
            onDeleteTemplate={removeTemplate}
          />
        )}
      </TabPanel>
    </div>
  );
};

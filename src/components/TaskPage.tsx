import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { colours } from "../colours";
import { useTask } from "../hooks/useTask";
import { useTemplates } from "../hooks/useTemplates";
import type { Snapshot, TaskInput } from "../types";
import { TaskForm } from "./TaskForm";
import { TaskSnapshotList } from "./TaskSnapshotList";
import { WButton } from "./WButton";
import { WError } from "./WError";
import { WLoading } from "./WLoading";
import { bottomBarStyle, WRow } from "./WRow";
import { WTabList } from "./WTabList";
import { WTabPanel } from "./WTabPanel";

type Tab = "snapshots" | "definition";

export const TaskPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const isNew = id === undefined;
  const defaultTab: Tab = isNew ? "definition" : "snapshots";
  const tabParam = searchParams.get("tab");
  const tab: Tab =
    tabParam === "definition" || tabParam === "snapshots"
      ? tabParam
      : defaultTab;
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
  } = useTask(id);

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
    if (await save(input)) {
      navigate("/");
    }
  };

  const handleDelete = async () => {
    if (await remove()) {
      navigate("/");
    }
  };

  if (loading) {
    return <WLoading />;
  }

  if (error) {
    return <WError error={error} />;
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
        <WTabList
          id="task"
          tabs={tabs}
          value={tab}
          onChange={(value) =>
            setSearchParams(value === defaultTab ? {} : { tab: value })
          }
        />
        <span
          aria-hidden="true"
          style={{
            height: 1,
            backgroundColor: colours.darkGrey,
            marginLeft: 16,
            marginRight: 16,
          }}
        />
      </div>
      <WTabPanel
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
              snapshots={task ? (task.snapshots ?? []) : draftSnapshots}
            />
            {runError && <WError error={runError} />}
            <WRow
              style={bottomBarStyle}
              left={
                <WButton onClick={handleRun} disabled={running}>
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
            onDelete={task ? handleDelete : undefined}
            deleting={removing}
            templates={templates}
            onSaveTemplate={() => addTemplate(fields)}
            onDeleteTemplate={removeTemplate}
          />
        )}
      </WTabPanel>
    </div>
  );
};

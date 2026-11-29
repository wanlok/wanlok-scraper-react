import { useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { useTask } from "../hooks/useTask";
import { useTemplates } from "../hooks/useTemplates";
import type { Snapshot, TaskInput } from "../types";
import { TaskForm } from "./TaskForm";
import { TaskSnapshotList } from "./TaskSnapshotList";
import { TemplateList } from "./TemplateList";
import { WButton } from "./WButton";
import { WError } from "./WError";
import { WLoading } from "./WLoading";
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
  const { templates, add: addTemplate, remove: removeTemplate } = useTemplates();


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
    <>
      <WTabList
        id="task"
        tabs={tabs}
        value={tab}
        onChange={(value) =>
          setSearchParams(value === defaultTab ? {} : { tab: value })
        }
      />
      <WTabPanel id="task" value={tab}>
        {tab === "snapshots" ? (
          <>
            <WButton onClick={handleRun} disabled={running}>
              Run
            </WButton>
            {runError && <WError error={runError} />}
            <TaskSnapshotList
              snapshots={task ? (task.snapshots ?? []) : draftSnapshots}
            />
          </>
        ) : (
          <div
            style={{
              display: "flex",
              paddingLeft: 16,
              paddingRight: 16,
              gap: 16,
            }}
          >
            <TaskForm
              task={task ?? undefined}
              fields={fields}
              onFieldsChange={setFields}
              onSubmit={handleSubmit}
              submitting={saving}
              error={saveError ?? removeError}
              onDelete={task ? handleDelete : undefined}
              deleting={removing}
              onSaveTemplate={() => addTemplate(fields)}
            />
            <div>
              <TemplateList
                templates={templates}
                onApply={setFields}
                onDelete={removeTemplate}
              />
            </div>
          </div>
        )}
      </WTabPanel>
    </>
  );
};

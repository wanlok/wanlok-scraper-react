import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useTestPages } from "../hooks/useTestPages";
import { stringifySelector, toTaskInput } from "../taskFields";
import type {
  DataSelector,
  Task,
  TaskFields,
  TaskInput,
  YesNo,
} from "../types";
import { useOfflineMode } from "../utils/offlineMode";
import { parseObject } from "../utils/parseObject";
import { BottomBar } from "./BottomBar";
import { SelectInput } from "./SelectInput";
import { TextInput } from "./TextInput";
import { WButton } from "./WButton";
import { WField } from "./WField";
import { WRadioGroup } from "./WRadioGroup";

const yesNoOptions: { value: YesNo; label: string }[] = [
  { value: "yes", label: "Yes" },
  { value: "no", label: "No" },
];

interface TaskFormProps {
  // Give a task to edit it; leave it out to add a new one.
  task?: Task;
  // What the fields hold. The page owns them, so they survive while the form is not shown.
  fields: TaskFields;
  onFieldsChange: (fields: TaskFields) => void;
  onSubmit: (input: TaskInput) => void | Promise<void>;
  submitting: boolean;
  error: string | null;
  // Shows a Delete button (after a confirmation). Only makes sense when editing.
  onDelete?: () => void | Promise<void>;
  deleting?: boolean;
  // Saved forms to start from. Choosing one fills the fields.
  templates: TaskFields[];
  onSaveTemplate: () => void;
  onDeleteTemplate: (index: number) => void;
}

export const TaskForm = ({
  task,
  fields,
  onFieldsChange,
  onSubmit,
  submitting,
  error,
  onDelete,
  deleting = false,
  templates,
  onSaveTemplate,
  onDeleteTemplate,
}: TaskFormProps) => {
  const { name, url, pageSelector, skipPage1, dataSelector, scheduled } =
    fields;
  const setName = (value: string) => onFieldsChange({ ...fields, name: value });
  const setUrl = (value: string) => onFieldsChange({ ...fields, url: value });
  const setPageSelector = (value: string) =>
    onFieldsChange({ ...fields, pageSelector: value });
  const setSkipPage1 = (value: YesNo) =>
    onFieldsChange({ ...fields, skipPage1: value });
  const setDataSelector = (value: string) =>
    onFieldsChange({ ...fields, dataSelector: value });
  const setScheduled = (value: YesNo) =>
    onFieldsChange({ ...fields, scheduled: value });
  const [inputError, setInputError] = useState<string | null>(null);
  // The index of the chosen template in `templates`, or "" for none.
  const [selectedTemplate, setSelectedTemplate] = useState("");
  const fileInput = useRef<HTMLInputElement>(null);
  const { testPages, testing } = useTestPages();
  const offline = useOfflineMode();

  const handleImport = async (event: ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    event.target.value = "";
    if (!file) {
      return;
    }
    try {
      const value = parseObject(await file.text(), file.name);
      onFieldsChange({
        name: typeof value.name === "string" ? value.name : "",
        url: typeof value.url === "string" ? value.url : "",
        pageSelector:
          typeof value.page_selector === "string" ? value.page_selector : "",
        skipPage1: value.skip_page_1 === false ? "no" : "yes",
        dataSelector: stringifySelector(value.data_selector as DataSelector),
        scheduled: value.scheduled === false ? "no" : "yes",
      });
      setInputError(null);
    } catch (e) {
      setInputError(e instanceof Error ? e.message : String(e));
    }
  };

  const handleSubmit = async (event: FormEvent) => {
    event.preventDefault();

    let input: TaskInput;
    try {
      input = toTaskInput(fields);
    } catch (e) {
      setInputError(e instanceof Error ? e.message : String(e));
      return;
    }

    setInputError(null);
    await onSubmit(input);
  };

  const failure = inputError ?? error;
  let message: string | undefined;
  if (failure) {
    message = `Error: ${failure}`;
  } else if (offline) {
    message = "Server offline. Tasks are saved in this browser.";
  }

  return (
    <form
      onSubmit={handleSubmit}
      style={{ flex: 1, display: "flex", flexDirection: "column" }}
    >
      <div>
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            padding: 16,
            gap: 16,
          }}
        >
          <WField label="Template" htmlFor="task-template">
            <SelectInput
              id="task-template"
              options={[
                { value: "", label: "Select a template" },
                ...templates.map((template, index) => ({
                  value: String(index),
                  label: template.name,
                })),
              ]}
              value={selectedTemplate}
              onChange={(value) => {
                setSelectedTemplate(value);
                if (value !== "") {
                  onFieldsChange(templates[Number(value)]);
                }
              }}
            />
          </WField>

          <WField label="Name" htmlFor="task-name">
            <TextInput
              id="task-name"
              rows={1}
              cols={60}
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </WField>

          <WField label="URL" htmlFor="task-url">
            <TextInput
              id="task-url"
              rows={1}
              cols={60}
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              placeholder="https://"
              spellCheck={false}
              required
            />
          </WField>

          <WField label="Page selector (optional)" htmlFor="task-page-selector">
            <TextInput
              id="task-page-selector"
              rows={1}
              cols={60}
              value={pageSelector}
              onChange={(e) => setPageSelector(e.target.value)}
              placeholder=".pagination a"
              spellCheck={false}
            />
          </WField>

          <WField label="Skip page 1" htmlFor="skip-page-1-yes">
            <WRadioGroup
              name="skip-page-1"
              options={yesNoOptions}
              value={skipPage1}
              onChange={setSkipPage1}
            />
          </WField>

          <WField
            label="Data selector (a CSS selector, or JSON)"
            htmlFor="task-data-selector"
          >
            <TextInput
              id="task-data-selector"
              rows={8}
              cols={60}
              value={dataSelector}
              onChange={(e) => setDataSelector(e.target.value)}
              placeholder={
                'p.name\n\nor\n\n{ "div.card": { "name": "h6.card-title", "price": ".price" } }'
              }
              spellCheck={false}
              required
            />
          </WField>

          <WField label="Scheduled" htmlFor="scheduled-yes">
            <WRadioGroup
              name="scheduled"
              options={yesNoOptions}
              value={scheduled}
              onChange={setScheduled}
            />
          </WField>
        </div>

        <BottomBar
          role={failure ? "alert" : "status"}
          message={message}
          left={
            <>
              {!task && (
                <>
                  <WButton
                    disabled={submitting}
                    onClick={() => fileInput.current?.click()}
                  >
                    Import
                  </WButton>
                  <input
                    ref={fileInput}
                    type="file"
                    accept="application/json,.json"
                    onChange={handleImport}
                    hidden
                  />
                </>
              )}

              <WButton type="submit" loading={submitting} disabled={deleting}>
                Save
              </WButton>

              {onDelete && (
                <WButton
                  loading={deleting}
                  disabled={submitting}
                  onClick={() => {
                    if (
                      window.confirm(
                        task
                          ? `Delete "${task.name}" and its snapshots?`
                          : `Delete "${name || "Untitled task"}"?`,
                      )
                    ) {
                      onDelete();
                    }
                  }}
                >
                  Delete
                </WButton>
              )}

              {task && (
                <WButton
                  disabled={submitting || deleting}
                  onClick={() => {
                    window.location.href = `/api/tasks/${encodeURIComponent(task.id)}/export`;
                  }}
                >
                  Export
                </WButton>
              )}
            </>
          }
          right={
            <>
              <WButton
                loading={testing}
                disabled={submitting || deleting || offline}
                onClick={() => testPages(fields)}
              >
                Test Page Selector
              </WButton>
              <WButton
                disabled={submitting || deleting || selectedTemplate === ""}
                onClick={() => {
                  onDeleteTemplate(Number(selectedTemplate));
                  setSelectedTemplate("");
                }}
              >
                Delete Selected Template
              </WButton>
              <WButton
                disabled={submitting || deleting || !name.trim()}
                onClick={() => {
                  onSaveTemplate();
                  setSelectedTemplate(String(templates.length));
                }}
              >
                Save as Template
              </WButton>
            </>
          }
        />
      </div>
    </form>
  );
};

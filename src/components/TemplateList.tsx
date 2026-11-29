import type { TaskFields } from "../types";
import { WButton } from "./WButton";

interface TemplateListProps {
  templates: TaskFields[];
  onApply: (template: TaskFields) => void;
  onDelete: (index: number) => void;
}

export const TemplateList = ({
  templates,
  onApply,
  onDelete,
}: TemplateListProps) => {
  if (templates.length === 0) {
    return <p>No templates yet.</p>;
  }

  return (
    <ul style={{ listStyle: "none", paddingLeft: 0, margin: 0 }}>
      {templates.map((template, index) => (
        <li key={index} style={{ display: "flex" }}>
          <WButton onClick={() => onApply(template)}>{template.name}</WButton>
          <WButton onClick={() => onDelete(index)}>Delete</WButton>
        </li>
      ))}
    </ul>
  );
};

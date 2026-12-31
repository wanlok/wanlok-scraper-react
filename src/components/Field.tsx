import type { ReactNode } from "react";

interface FieldProps {
  label: string;
  htmlFor: string;
  children: ReactNode;
}

export const Field = ({ label, htmlFor, children }: FieldProps) => {
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 8,
      }}
    >
      <label htmlFor={htmlFor} style={{ fontWeight: "bold" }}>
        {label}
      </label>
      {children}
    </div>
  );
};

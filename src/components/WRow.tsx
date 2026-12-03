import type { ReactNode } from "react";

interface WRowProps {
  left: ReactNode;
  right: ReactNode;
}

export const WRow = ({ left, right }: WRowProps) => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 1,
      }}
    >
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
};

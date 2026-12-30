import type { CSSProperties } from "react";
import { colours } from "../colours";

interface SeparatorProps {
  vertical?: boolean;
  style?: CSSProperties;
}

export const Separator = ({ vertical = false, style }: SeparatorProps) => {
  return (
    <span
      aria-hidden="true"
      style={{
        display: "block",
        ...(vertical ? { width: 1 } : { height: 1 }),
        backgroundColor: colours.grey,
        ...style,
      }}
    />
  );
};

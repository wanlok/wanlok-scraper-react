import type { CSSProperties, ReactNode } from "react";
import { colours } from "../colours";

export const bottomBarStyle: CSSProperties = {
  marginTop: "auto",
  position: "sticky",
  bottom: 0,
  backgroundColor: colours.white,
  paddingTop: 8,
  paddingBottom: 8,
  paddingLeft: 16,
  paddingRight: 16,
};

interface WRowProps {
  left?: ReactNode;
  right?: ReactNode;
  style?: CSSProperties;
}

export const WRow = ({ left, right, style }: WRowProps) => {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 1,
        ...style,
      }}
    >
      <div>{left}</div>
      <div>{right}</div>
    </div>
  );
};

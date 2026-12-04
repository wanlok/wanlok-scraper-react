import type { CSSProperties, ReactNode } from "react";
import { colours } from "../colours";

export const bottomBarStyle: CSSProperties = {
  marginTop: "auto",
  position: "sticky",
  bottom: 0,
  backgroundColor: colours.white,
  paddingBottom: 16,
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
        flexDirection: "column",
        gap: 16,
        ...style,
      }}
    >
      <span
        aria-hidden="true"
        style={{ height: 1, backgroundColor: colours.darkGrey }}
      />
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
    </div>
  );
};

import type { CSSProperties, ReactNode } from "react";
import { colours } from "../colours";
import { useIsMobile } from "../hooks/useIsMobile";
import { Separator } from "./Separator";

export const bottomBarStyle: CSSProperties = {
  marginTop: "auto",
  position: "sticky",
  bottom: 0,
  backgroundColor: colours.white,
};

interface WRowProps {
  left?: ReactNode;
  right?: ReactNode;
  style?: CSSProperties;
}

export const WRow = ({ left, right, style }: WRowProps) => {
  const { ref, isMobile } = useIsMobile<HTMLDivElement>();
  const sideStyle: CSSProperties = {
    display: isMobile ? "contents" : "flex",
    gap: 1,
  };

  return (
    <div
      ref={ref}
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        ...style,
      }}
    >
      <Separator />
      <div
        style={{
          display: isMobile ? "grid" : "flex",
          gridTemplateColumns: "repeat(auto-fit, minmax(40%, 1fr))",
          flexWrap: "wrap",
          justifyContent: "space-between",
          gap: 1,
          paddingBottom: 16,
          paddingLeft: 16,
          paddingRight: 16,
        }}
      >
        <div style={sideStyle}>{left}</div>
        <div style={sideStyle}>{right}</div>
      </div>
    </div>
  );
};

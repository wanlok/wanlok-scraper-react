import type { CSSProperties, ReactNode } from "react";
import { useIsMobile } from "../hooks/useIsMobile";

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
        display: isMobile ? "grid" : "flex",
        gridTemplateColumns: "repeat(auto-fit, minmax(40%, 1fr))",
        flexWrap: "wrap",
        justifyContent: "space-between",
        gap: 1,
        paddingLeft: 16,
        paddingRight: 16,
        ...style,
      }}
    >
      <div style={sideStyle}>{left}</div>
      <div style={sideStyle}>{right}</div>
    </div>
  );
};

import type { CSSProperties, ReactNode } from "react";

interface WTabPanelProps {
  id: string;
  value: string;
  children: ReactNode;
  style?: CSSProperties;
}

export const WTabPanel = ({ id, value, children, style }: WTabPanelProps) => {
  return (
    <div
      role="tabpanel"
      id={`${id}-panel-${value}`}
      aria-labelledby={`${id}-tab-${value}`}
      tabIndex={0}
      style={style}
    >
      {children}
    </div>
  );
};

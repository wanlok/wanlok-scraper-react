import type { CSSProperties, ReactNode } from "react";

interface TabPanelProps {
  id: string;
  value: string;
  children: ReactNode;
  style?: CSSProperties;
}

export const TabPanel = ({ id, value, children, style }: TabPanelProps) => {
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

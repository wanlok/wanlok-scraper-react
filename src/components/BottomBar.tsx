import type { ReactNode } from "react";
import { colours } from "../colours";
import { Separator } from "./Separator";
import { WRow } from "./WRow";

interface BottomBarProps {
  role?: "alert" | "status";
  message?: string;
  left?: ReactNode;
  right?: ReactNode;
}

export const BottomBar = ({ role, message, left, right }: BottomBarProps) => {
  return (
    <div
      style={{
        marginTop: "auto",
        position: "sticky",
        bottom: 0,
        backgroundColor: colours.white,
        display: "flex",
        flexDirection: "column",
        gap: 16,
        paddingBottom: 16,
      }}
    >
      <Separator />
      {message && (
        <>
          <WRow
            left={
              <p role={role} style={{ margin: 0 }}>
                {message}
              </p>
            }
          />
          <Separator style={{ marginLeft: 16, marginRight: 16 }} />
        </>
      )}
      <WRow left={left} right={right} />
    </div>
  );
};

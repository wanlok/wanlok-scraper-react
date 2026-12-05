import type { CSSProperties } from "react";
import { useWidth } from "../hooks/useWidth";
import type { Snapshot } from "../types";
import { Separator } from "./Separator";
import { WButton } from "./WButton";

interface TaskSnapshotListProps {
  snapshots: Snapshot[];
}

const rowStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  padding: 16,
};

const pad = (value: number) => String(value).padStart(2, "0");

const formatDate = (value: string) => {
  const date = new Date(value);
  const day = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
  const time = `${pad(date.getHours() % 12 || 12)}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  return `${day} ${time} ${date.getHours() < 12 ? "AM" : "PM"}`;
};

export const TaskSnapshotList = ({ snapshots }: TaskSnapshotListProps) => {
  const { ref, width } = useWidth<HTMLDivElement>();
  const isMobile = width < 670;

  const detailsStyle: CSSProperties = {
    flex: "1 1 0",
    minWidth: 170,
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
    gap: 8,
  };
  const columnStyle: CSSProperties = {
    flex: isMobile ? undefined : "1 1 0",
    minWidth: 0,
    overflowWrap: "anywhere",
  };
  const actionsStyle: CSSProperties = {
    flex: isMobile ? "0 1 auto" : "0 0 230px",
    minWidth: 0,
    display: "flex",
    flexWrap: "wrap",
    gap: 1,
  };

  return (
    <div ref={ref}>
      {snapshots.length === 0 ? (
        <p>Nothing has been scraped yet.</p>
      ) : (
        <>
          {!isMobile && (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div style={rowStyle}>
                <div style={detailsStyle}>
                  <span style={columnStyle}>Date/Time</span>
                  <span style={columnStyle}>Status</span>
                  <span style={columnStyle}>Counts</span>
                </div>
                <span style={actionsStyle}>Actions</span>
              </div>
              <Separator />
            </div>
          )}
          <ul
            style={{
              listStyle: "none",
              margin: 0,
              paddingLeft: 0,
              display: "flex",
              flexDirection: "column",
              gap: 1,
            }}
          >
            {snapshots.map((snapshot, index) => (
              <li
                key={snapshot.date}
                style={{ display: "flex", flexDirection: "column" }}
              >
                {index > 0 && (
                  <Separator style={{ marginLeft: 16, marginRight: 16 }} />
                )}
                <div style={rowStyle}>
                  <div style={detailsStyle}>
                    <span style={columnStyle}>{formatDate(snapshot.date)}</span>
                    <span style={columnStyle}>{snapshot.status}</span>
                    <span style={columnStyle}>
                      {snapshot.data &&
                        (snapshot.data.length === 1
                          ? "1 item"
                          : `${snapshot.data.length} items`)}
                    </span>
                  </div>
                  <div style={actionsStyle}>
                    <WButton>Details</WButton>
                    <WButton>Test A</WButton>
                    <WButton>Test B</WButton>
                  </div>
                </div>
              </li>
            ))}
          </ul>
        </>
      )}
    </div>
  );
};

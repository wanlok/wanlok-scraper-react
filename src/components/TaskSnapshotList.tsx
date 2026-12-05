import type { CSSProperties } from "react";
import type { Snapshot } from "../types";
import { Separator } from "./Separator";
import { WButton } from "./WButton";

interface TaskSnapshotListProps {
  snapshots: Snapshot[];
}

const columnStyle: CSSProperties = {
  flex: "1 1 calc((400px - 100%) * 999)",
  minWidth: 0,
  overflowWrap: "anywhere",
};

const pad = (value: number) => String(value).padStart(2, "0");

const formatDate = (value: string) => {
  const date = new Date(value);
  const day = `${pad(date.getDate())}/${pad(date.getMonth() + 1)}/${date.getFullYear()}`;
  const time = `${pad(date.getHours() % 12 || 12)}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`;
  return `${day} ${time} ${date.getHours() < 12 ? "AM" : "PM"}`;
};

export const TaskSnapshotList = ({ snapshots }: TaskSnapshotListProps) => {
  if (snapshots.length === 0) {
    return <p>Nothing has been scraped yet.</p>;
  }

  return (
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
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              padding: 16,
            }}
          >
            <div
              style={{
                flex: "1 1 0",
                minWidth: 170,
                display: "flex",
                flexWrap: "wrap",
                gap: 8,
              }}
            >
              <span style={columnStyle}>{formatDate(snapshot.date)}</span>
              <span style={columnStyle}>{snapshot.status}</span>
              <span style={columnStyle}>
                {snapshot.data &&
                  (snapshot.data.length === 1
                    ? "1 item"
                    : `${snapshot.data.length} items`)}
              </span>
            </div>
            <div
              style={{
                flex: "0 1 auto",
                minWidth: 0,
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "flex-end",
                gap: 1,
              }}
            >
              <WButton>Details</WButton>
              <WButton>Test A</WButton>
              <WButton>Test B</WButton>
            </div>
          </div>
        </li>
      ))}
    </ul>
  );
};

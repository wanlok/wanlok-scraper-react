import type { CSSProperties } from "react";
import { useNavigate } from "react-router-dom";
import { useIsMobile } from "../hooks/useIsMobile";
import type { Snapshot } from "../types";
import { formatDate } from "../utils/formatDate";
import { Separator } from "./Separator";
import { tabStyle, WButton } from "./WButton";

interface TaskSnapshotListProps {
  taskId?: string;
  snapshots: Snapshot[];
}

const rowStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  paddingLeft: 16,
};

export const TaskSnapshotList = ({
  taskId,
  snapshots,
}: TaskSnapshotListProps) => {
  const { ref, isMobile } = useIsMobile<HTMLDivElement>();
  const navigate = useNavigate();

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
    flex: isMobile ? "0 1 auto" : "0 0 202px",
    minWidth: 0,
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
  };

  return (
    <div ref={ref}>
      {snapshots.length === 0 ? (
        <p>Nothing has been scraped yet.</p>
      ) : (
        <>
          {!isMobile && (
            <div style={{ display: "flex", flexDirection: "column" }}>
              <div
                style={{
                  ...rowStyle,
                  paddingTop: 16,
                  paddingBottom: 16,
                  fontWeight: "bold",
                }}
              >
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
                    <div style={{ display: "flex" }}>
                      <Separator
                        vertical
                        style={{ marginTop: 16, marginBottom: 16 }}
                      />
                      <WButton
                        wStyle={tabStyle}
                        disabled={taskId === undefined}
                        onClick={() =>
                          navigate(
                            `/tasks/${encodeURIComponent(taskId ?? "")}/snapshots/${snapshots.length - index}`,
                          )
                        }
                      >
                        Details
                      </WButton>
                    </div>
                    {isMobile && <Separator style={{ marginRight: 16 }} />}
                    <div style={{ display: "flex" }}>
                      <Separator
                        vertical
                        style={{ marginTop: 16, marginBottom: 16 }}
                      />
                      <WButton wStyle={tabStyle}>Test</WButton>
                    </div>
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

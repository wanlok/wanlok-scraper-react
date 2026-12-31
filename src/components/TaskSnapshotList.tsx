import { useNavigate } from "react-router-dom";
import type { Snapshot } from "../types";
import { formatDate } from "../utils/formatDate";
import { WTable } from "./WTable";

interface TaskSnapshotListProps {
  taskId?: string;
  snapshots: Snapshot[];
}

export const TaskSnapshotList = ({
  taskId,
  snapshots,
}: TaskSnapshotListProps) => {
  const navigate = useNavigate();

  return (
    <WTable
      columns={["Date/Time", "Status", "Counts"]}
      emptyMessage="Nothing has been scraped yet."
      rows={snapshots.map((snapshot, index) => {
        return {
          key: snapshot.date,
          cells: [
            formatDate(snapshot.date),
            snapshot.status,
            snapshot.data &&
              (snapshot.data.length === 1
                ? "1 item"
                : `${snapshot.data.length} items`),
          ],
          actions: [
            {
              label: "Details",
              disabled: taskId === undefined,
              onClick: () => {
                navigate(
                  `/tasks/${encodeURIComponent(taskId ?? "")}/snapshots/${snapshots.length - index}`,
                );
              },
            },
            { label: "Test" },
          ],
        };
      })}
    />
  );
};

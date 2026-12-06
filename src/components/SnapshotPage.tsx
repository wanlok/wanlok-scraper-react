import { useParams } from "react-router-dom";
import { useTask } from "../hooks/useTask";
import { formatDate } from "../utils/formatDate";
import { WError } from "./WError";
import { WLoading } from "./WLoading";

export const SnapshotPage = () => {
  const { id, position } = useParams();
  const { task, loading, error } = useTask(id);

  if (loading) {
    return <WLoading />;
  }

  if (error) {
    return <WError error={error} />;
  }

  const snapshots = task?.snapshots ?? [];
  const snapshot = snapshots[snapshots.length - Number(position)];

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        gap: 16,
        padding: 16,
      }}
    >
      {snapshot ? (
        <>
          <span>Date/Time: {formatDate(snapshot.date)}</span>
          <span>Status: {snapshot.status}</span>
          {snapshot.error && <WError error={snapshot.error} />}
          {snapshot.data && (
            <>
              <span>Counts: {snapshot.data.length}</span>
              <pre style={{ margin: 0, overflow: "auto" }}>
                {JSON.stringify(snapshot.data, null, 2)}
              </pre>
            </>
          )}
        </>
      ) : (
        <WError error="Snapshot not found" />
      )}
    </div>
  );
};

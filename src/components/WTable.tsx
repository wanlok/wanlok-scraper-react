import { Fragment, type CSSProperties, type ReactNode } from "react";
import { useIsMobile } from "../hooks/useIsMobile";
import { Separator } from "./Separator";
import { tabStyle, WButton } from "./WButton";

export interface WTableAction {
  label: string;
  disabled?: boolean;
  onClick?: () => void;
}

export interface WTableRow {
  key: string;
  cells: ReactNode[];
  actions: WTableAction[];
  marker?: ReactNode;
}

interface WTableProps {
  columns: string[];
  rows: WTableRow[];
  emptyMessage?: string;
}

const actionWidth = 101;

const rowStyle: CSSProperties = {
  display: "flex",
  alignItems: "center",
  gap: 8,
  paddingLeft: 16,
};

export const WTable = ({ columns, rows, emptyMessage }: WTableProps) => {
  const { ref, isMobile } = useIsMobile<HTMLDivElement>();
  const maxActions = Math.max(
    0,
    ...rows.map((row) => {
      return row.actions.length;
    }),
  );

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
    flex: isMobile ? "0 1 auto" : `0 0 ${maxActions * actionWidth}px`,
    minWidth: 0,
    display: "flex",
    flexDirection: isMobile ? "column" : "row",
  };

  return (
    <div ref={ref}>
      {rows.length === 0 ? (
        emptyMessage && (
          <div style={{ paddingLeft: 16, paddingRight: 16 }}>
            <p>{emptyMessage}</p>
          </div>
        )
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
                  {columns.map((column) => {
                    return (
                      <span key={column} style={columnStyle}>
                        {column}
                      </span>
                    );
                  })}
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
            {rows.map((row, index) => {
              return (
                <li
                  key={row.key}
                  style={{
                    position: "relative",
                    display: "flex",
                    flexDirection: "column",
                  }}
                >
                  {row.marker && (
                    <span style={{ position: "absolute", top: 0, left: 0 }}>
                      {row.marker}
                    </span>
                  )}
                  {index > 0 && (
                    <Separator style={{ marginLeft: 16, marginRight: 16 }} />
                  )}
                  <div style={rowStyle}>
                    <div style={detailsStyle}>
                      {row.cells.map((cell, cellIndex) => {
                        return (
                          <span key={columns[cellIndex]} style={columnStyle}>
                            {cell}
                          </span>
                        );
                      })}
                    </div>
                    <div style={actionsStyle}>
                      {row.actions.map((action, actionIndex) => {
                        return (
                          <Fragment key={action.label}>
                            {isMobile && actionIndex > 0 && (
                              <Separator style={{ marginRight: 16 }} />
                            )}
                            <div style={{ display: "flex" }}>
                              <Separator
                                vertical
                                style={{ marginTop: 16, marginBottom: 16 }}
                              />
                              <WButton
                                wStyle={tabStyle}
                                disabled={action.disabled}
                                onClick={action.onClick}
                              >
                                {action.label}
                              </WButton>
                            </div>
                          </Fragment>
                        );
                      })}
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </>
      )}
    </div>
  );
};

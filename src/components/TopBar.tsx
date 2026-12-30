import { Fragment } from "react";
import { colours } from "../colours";
import { WLink } from "./WLink";

interface TopBarLink {
  to: string;
  label: string;
}

interface TopBarProps {
  leftText?: string;
  leftLinks?: TopBarLink[];
  rightLinks?: TopBarLink[];
  asNavigationBar?: boolean;
}

export const TopBar = ({
  leftText,
  leftLinks,
  rightLinks,
  asNavigationBar = false,
}: TopBarProps) => {
  if (!leftText && !leftLinks && !rightLinks) {
    return null;
  }

  return (
    <div style={{ position: "sticky", top: 0, backgroundColor: colours.black }}>
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          padding: 16,
          fontSize: 16,
          color: colours.white,
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          {leftText && <span>{leftText}</span>}
          {leftLinks?.map(({ to, label }, index) => {
            return (
              <Fragment key={to}>
                {asNavigationBar && index > 0 && <span>/</span>}
                <WLink to={to} style={{ color: colours.white }}>
                  {label}
                </WLink>
              </Fragment>
            );
          })}
        </div>
        <div style={{ display: "flex", gap: 16 }}>
          {rightLinks?.map(({ to, label }) => {
            return (
              <WLink key={to} to={to} style={{ color: colours.white }}>
                {label}
              </WLink>
            );
          })}
        </div>
      </div>
    </div>
  );
};

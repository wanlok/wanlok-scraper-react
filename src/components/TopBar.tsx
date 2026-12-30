import { colours } from "../colours";
import { WLink } from "./WLink";

interface TopBarLink {
  to: string;
  label: string;
}

interface TopBarProps {
  links?: TopBarLink[];
  asNavigationBar?: boolean;
}

export const TopBar = ({ links, asNavigationBar = false }: TopBarProps) => {
  if (!links) {
    return null;
  }

  return (
    <div style={{ position: "sticky", top: 0, backgroundColor: colours.black }}>
      <div style={{ padding: 16, fontSize: 16, color: colours.white }}>
        {links.map(({ to, label }, index) => {
          return (
            <span key={to}>
              {asNavigationBar && index > 0 && " / "}
              <WLink to={to} style={{ color: colours.white }}>
                {label}
              </WLink>
            </span>
          );
        })}
      </div>
    </div>
  );
};

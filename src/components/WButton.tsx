import { useState, type ButtonHTMLAttributes, type CSSProperties } from "react";
import spinner from "../assets/spinner.svg";
import { colours } from "../colours";
import type { WStyle } from "../types";

export const clearStyle: WStyle = {
  regular: {
    appearance: "none",
    backgroundColor: "unset",
    border: "none",
    borderRadius: 0,
    margin: 0,
    padding: 0,
    font: "inherit",
    color: colours.black,
    cursor: "pointer",
  },
};

export const defaultStyle: WStyle = {
  regular: {
    ...clearStyle.regular,
    fontSize: 16,
    paddingLeft: 16,
    paddingRight: 16,
    height: 40,
    backgroundColor: colours.grey,
  },
  hover: {
    backgroundColor: colours.darkGrey,
  },
  disabled: {
    color: colours.darkGrey,
    cursor: "default",
  },
};

export const tabStyle: WStyle = {
  regular: {
    ...clearStyle.regular,
    fontSize: 16,
    paddingLeft: 16,
    paddingRight: 16,
    width: 100,
    height: 100,
    borderTop: "none",
    borderLeft: "none",
    borderRight: "none",
  },
  hover: {
    backgroundColor: colours.lightGrey,
  },
};

export const selectedTabStyle: WStyle = {
  regular: {
    ...tabStyle.regular,
    fontWeight: "bold",
  },
  hover: tabStyle.hover,
};

interface WButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  loading?: boolean;
  wStyle?: WStyle;
}

export const WButton = ({
  type = "button",
  loading = false,
  disabled = false,
  wStyle = defaultStyle,
  style,
  children,
  ...props
}: WButtonProps) => {
  const [hovered, setHovered] = useState(false);
  const resetHover = Object.fromEntries(
    Object.keys(wStyle?.hover ?? {}).map((key) => [key, "unset"]),
  ) as CSSProperties;
  const inactive = disabled || loading;

  return (
    <button
      type={type}
      disabled={inactive}
      aria-busy={loading}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...resetHover,
        ...wStyle?.regular,
        ...(hovered && !inactive ? wStyle?.hover : undefined),
        ...(inactive ? { cursor: "default" } : undefined),
        ...(disabled ? wStyle?.disabled : undefined),
        position: "relative",
        ...style,
      }}
      {...props}
    >
      <span style={{ opacity: loading ? 0 : undefined }}>{children}</span>
      {loading && (
        <img
          src={spinner}
          alt=""
          width={20}
          height={20}
          style={{ position: "absolute", inset: 0, margin: "auto" }}
        />
      )}
    </button>
  );
};

import { useState, type ButtonHTMLAttributes, type CSSProperties } from "react";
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
    paddingLeft: 16,
    paddingRight: 16,
    height: 40,
    backgroundColor: colours.lightGrey,
  },
  hover: {
    backgroundColor: colours.grey,
  },
  disabled: {
    color: colours.darkGrey,
    cursor: "default",
  },
};

export const tabStyle: WStyle = {
  regular: {
    ...clearStyle.regular,
    paddingLeft: 16,
    paddingRight: 16,
    height: 40,
    borderTop: "none",
    borderLeft: "none",
    borderRight: "none",
  },
  hover: {
    backgroundColor: colours.grey,
  },
};

export const selectedTabStyle: WStyle = {
  regular: {
    ...tabStyle.regular,
    borderTop: `${colours.black} solid 1px`,
    borderLeft: `${colours.black} solid 1px`,
    borderRight: `${colours.black} solid 1px`,
  },
  hover: tabStyle.hover,
};

interface WButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  wStyle?: WStyle;
}

export const WButton = ({
  type = "button",
  wStyle = defaultStyle,
  style,
  ...props
}: WButtonProps) => {
  const [hovered, setHovered] = useState(false);
  const resetHover = Object.fromEntries(
    Object.keys(wStyle?.hover ?? {}).map((key) => [key, "unset"]),
  ) as CSSProperties;

  return (
    <button
      type={type}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        ...resetHover,
        ...wStyle?.regular,
        ...(hovered && !props.disabled ? wStyle?.hover : undefined),
        ...(props.disabled ? wStyle?.disabled : undefined),
        ...style,
      }}
      {...props}
    />
  );
};

import { useState } from "react";
import { Link, type LinkProps } from "react-router-dom";
import { colours } from "../colours";

export const WLink = ({ style, ...props }: LinkProps) => {
  const [hovered, setHovered] = useState(false);

  return (
    <Link
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      style={{
        color: colours.black,
        textDecoration: hovered ? "underline" : "none",
        ...style,
      }}
      {...props}
    />
  );
};

import {
  useState,
  type CSSProperties,
  type FocusEvent,
  type HTMLAttributes,
} from "react";
import { colours } from "../colours";

const inputStyle: CSSProperties = {
  width: "100%",
  boxSizing: "border-box",
  fontSize: 16,
  fontFamily: "inherit",
  minHeight: 40,
  lineHeight: "24px",
  paddingTop: 7,
  paddingBottom: 7,
  paddingLeft: 8,
  paddingRight: 8,
  borderRadius: 0,
  border: `1px solid ${colours.grey}`,
  outlineOffset: -1,
};

export const useInputStyle = <T extends HTMLElement>({
  onFocus,
  onBlur,
}: Pick<HTMLAttributes<T>, "onFocus" | "onBlur">) => {
  const [focused, setFocused] = useState(false);

  return {
    style: {
      ...inputStyle,
      outline: focused ? `1px solid ${colours.black}` : "none",
    },
    onFocus: (event: FocusEvent<T>) => {
      setFocused(true);
      onFocus?.(event);
    },
    onBlur: (event: FocusEvent<T>) => {
      setFocused(false);
      onBlur?.(event);
    },
  };
};

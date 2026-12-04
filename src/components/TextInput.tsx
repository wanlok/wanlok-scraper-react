import {
  useLayoutEffect,
  useRef,
  useState,
  type TextareaHTMLAttributes,
} from "react";
import { colours } from "../colours";

export const TextInput = ({
  style,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) => {
  const ref = useRef<HTMLTextAreaElement>(null);
  const [focused, setFocused] = useState(false);

  useLayoutEffect(() => {
    const fitHeight = () => {
      const element = ref.current;
      if (!element) {
        return;
      }
      element.style.height = "auto";
      const border = element.offsetHeight - element.clientHeight;
      element.style.height = `${element.scrollHeight + border}px`;
    };

    fitHeight();
    window.addEventListener("resize", fitHeight);
    return () => window.removeEventListener("resize", fitHeight);
  }, [props.value]);

  return (
    <textarea
      {...props}
      style={{
        width: "100%",
        boxSizing: "border-box",
        resize: "none",
        overflow: "hidden",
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
        outline: focused ? `1px solid ${colours.black}` : "none",
        outlineOffset: -1,
        ...style,
      }}
      onFocus={(event) => {
        setFocused(true);
        props.onFocus?.(event);
      }}
      onBlur={(event) => {
        setFocused(false);
        props.onBlur?.(event);
      }}
      ref={ref}
    />
  );
};

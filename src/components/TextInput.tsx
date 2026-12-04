import { useLayoutEffect, useRef, type TextareaHTMLAttributes } from "react";
import { useInputStyle } from "../hooks/useInputStyle";

export const TextInput = ({
  style,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) => {
  const ref = useRef<HTMLTextAreaElement>(null);
  const input = useInputStyle<HTMLTextAreaElement>(props);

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
        ...input.style,
        resize: "none",
        overflow: "hidden",
        ...style,
      }}
      onFocus={input.onFocus}
      onBlur={input.onBlur}
      ref={ref}
    />
  );
};

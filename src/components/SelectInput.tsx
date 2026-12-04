import type { SelectHTMLAttributes } from "react";
import { colours } from "../colours";
import { useInputStyle } from "../hooks/useInputStyle";

interface SelectInputOption<T extends string> {
  value: T;
  label: string;
}

interface SelectInputProps<T extends string> extends Omit<
  SelectHTMLAttributes<HTMLSelectElement>,
  "value" | "onChange"
> {
  options: SelectInputOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

const arrow = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="8"><path d="M1 1l5 5 5-5" fill="none" stroke="${colours.black}" stroke-width="2"/></svg>`;

export const SelectInput = <T extends string>({
  options,
  onChange,
  style,
  ...props
}: SelectInputProps<T>) => {
  const input = useInputStyle<HTMLSelectElement>(props);

  return (
    <select
      style={{
        ...input.style,
        appearance: "none",
        backgroundColor: colours.white,
        backgroundImage: `url("data:image/svg+xml,${encodeURIComponent(arrow)}")`,
        backgroundRepeat: "no-repeat",
        backgroundPosition: "right 8px center",
        color: colours.black,
        ...style,
      }}
      onChange={(e) => onChange(e.target.value as T)}
      {...props}
      onFocus={input.onFocus}
      onBlur={input.onBlur}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

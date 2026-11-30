import type { SelectHTMLAttributes } from "react";

interface SelectInputOption<T extends string> {
  value: T;
  label: string;
}

interface SelectInputProps<T extends string>
  extends Omit<SelectHTMLAttributes<HTMLSelectElement>, "value" | "onChange"> {
  options: SelectInputOption<T>[];
  value: T;
  onChange: (value: T) => void;
}

export const SelectInput = <T extends string>({
  options,
  onChange,
  style,
  ...props
}: SelectInputProps<T>) => {
  return (
    <select
      style={{ width: "100%", boxSizing: "border-box", ...style }}
      onChange={(e) => onChange(e.target.value as T)}
      {...props}
    >
      {options.map((option) => (
        <option key={option.value} value={option.value}>
          {option.label}
        </option>
      ))}
    </select>
  );
};

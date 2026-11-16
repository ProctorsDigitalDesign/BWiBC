import type { CSSProperties, ReactNode, SelectHTMLAttributes } from "react";

const ACCENT_BORDER = "1px solid #FFBB2B";

export type SelectOption = {
  value: string;
  label: string;
};

export type SelectFieldProps = {
  id?: string;
  label: ReactNode;
  value: string;
  onChange: (value: string) => void;
  options: SelectOption[];
  placeholder?: string;
  error?: string;
  compact?: boolean;
  groupStyle?: CSSProperties;
  selectStyle?: CSSProperties;
} & Omit<SelectHTMLAttributes<HTMLSelectElement>, "id" | "value" | "onChange" | "style" | "className">;

export function SelectField({
  id,
  label,
  value,
  onChange,
  options,
  placeholder,
  error,
  compact = false,
  groupStyle,
  selectStyle,
  ...rest
}: SelectFieldProps) {
  return (
    <div
      className="form-group"
      style={{ marginBottom: compact ? 0 : undefined, ...groupStyle }}
    >
      <label className="form-label" htmlFor={id}>
        {label}
      </label>
      <select
        id={id}
        className="form-select"
        style={{ border: ACCENT_BORDER, ...selectStyle }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        {...rest}
      >
        {placeholder ? <option value="">{placeholder}</option> : null}
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
}

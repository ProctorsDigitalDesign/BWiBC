import type { CSSProperties, InputHTMLAttributes, ReactNode } from "react";

const ACCENT_BORDER = "1px solid #FFBB2B";

export type TextFieldProps = {
  id?: string;
  label: ReactNode;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  type?: "text" | "email" | "number";
  placeholder?: string;
  step?: string | number;
  compact?: boolean;
  inputStyle?: CSSProperties;
  groupStyle?: CSSProperties;
  className?: string;
  inputClassName?: string;
  hideLabel?: boolean;
  labelStyle?: CSSProperties;
} & Omit<InputHTMLAttributes<HTMLInputElement>, "id" | "value" | "onChange" | "type" | "placeholder" | "step" | "className" | "style">;

export function TextField({
  id,
  label,
  value,
  onChange,
  error,
  type = "text",
  placeholder,
  step,
  compact = false,
  inputStyle,
  groupStyle,
  className,
  inputClassName = "form-input",
  hideLabel = false,
  labelStyle,
  ...rest
}: TextFieldProps) {
  return (
    <div
      className={["form-group", className].filter(Boolean).join(" ")}
      style={{ marginBottom: compact ? 0 : undefined, ...groupStyle }}
    >
      {!hideLabel && (
        <label className="form-label" htmlFor={id} style={labelStyle}>
          {label}
        </label>
      )}
      <input
        id={id}
        type={type}
        step={step}
        className={inputClassName}
        style={{ border: ACCENT_BORDER, ...inputStyle }}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        {...rest}
      />
      {error ? <p className="form-error">{error}</p> : null}
    </div>
  );
}

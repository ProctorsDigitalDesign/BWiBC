import { TextField, type TextFieldProps } from "./TextField";

export type NumberFieldProps = Omit<TextFieldProps, "type"> & {
  step?: string | number;
};

export function NumberField({ step, ...props }: NumberFieldProps) {
  return <TextField type="number" step={step} {...props} />;
}

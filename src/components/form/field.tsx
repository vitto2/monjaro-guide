import type { ReactNode } from "react";

export const inputClass =
  "min-h-12 w-full rounded-lg border border-control bg-surface px-3 py-2 text-base aria-invalid:border-2 aria-invalid:border-emergency";

export const errorId = (name: string) => `${name}-erro`;
const hintId = (name: string) => `${name}-ajuda`;

/** Attributes that tie a control to its hint and to its error message. */
export const describe = (name: string, error?: string, hint?: ReactNode) => ({
  "aria-invalid": error ? (true as const) : undefined,
  "aria-describedby":
    [hint ? hintId(name) : "", error ? errorId(name) : ""].filter(Boolean).join(" ") || undefined,
});

export function FieldError({ name, error }: { name: string; error?: string }) {
  if (!error) return null;
  return (
    <p id={errorId(name)} className="font-semibold text-emergency">
      {error}
    </p>
  );
}

type FieldProps = { name: string; label: string; hint?: ReactNode; error?: string };

export function Field({
  name,
  label,
  hint,
  error,
  children,
}: FieldProps & { children: ReactNode }) {
  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={name} className="font-semibold">
        {label}
      </label>
      {hint && (
        <p id={hintId(name)} className="max-w-[60ch] text-sm text-muted">
          {hint}
        </p>
      )}
      {children}
      <FieldError name={name} error={error} />
    </div>
  );
}

export function TextField({
  name,
  label,
  hint,
  error,
  ...input
}: FieldProps & {
  type?: "text" | "date" | "datetime-local";
  inputMode?: "decimal";
  defaultValue?: string;
  max?: string;
  required?: boolean;
}) {
  return (
    <Field name={name} label={label} hint={hint} error={error}>
      <input
        id={name}
        name={name}
        autoComplete="off"
        className={inputClass}
        {...describe(name, error, hint)}
        {...input}
      />
    </Field>
  );
}

export function ChoiceField<T extends string>({
  name,
  label,
  hint,
  error,
  options,
  defaultValue,
}: FieldProps & {
  options: readonly { value: T; label: string; note?: string }[];
  defaultValue?: string;
}) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-2" {...describe(name, error, hint)}>
      <legend className="mb-2 font-semibold">{label}</legend>
      {hint && (
        <p id={hintId(name)} className="max-w-[60ch] text-sm text-muted">
          {hint}
        </p>
      )}
      <div className="grid gap-2 sm:auto-cols-fr sm:grid-flow-col">
        {options.map((option) => (
          <label
            key={option.value}
            className="flex min-h-14 cursor-pointer items-center gap-3 rounded-lg border border-control bg-surface px-4 py-2 transition-colors duration-150 hover:bg-primary-soft has-checked:border-primary has-checked:bg-primary-soft has-checked:ring-1 has-checked:ring-primary"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              defaultChecked={defaultValue === option.value}
              required
              className="size-5 shrink-0 accent-primary"
            />
            <span>
              <span className="block font-semibold">{option.label}</span>
              {option.note && <span className="block text-sm text-muted">{option.note}</span>}
            </span>
          </label>
        ))}
      </div>
      <FieldError name={name} error={error} />
    </fieldset>
  );
}

export function CheckField({
  name,
  label,
  hint,
  error,
  defaultChecked,
}: FieldProps & { defaultChecked?: boolean }) {
  return (
    <div className="flex flex-col gap-1">
      <label className="flex min-h-11 cursor-pointer items-start gap-3 py-2">
        <input
          type="checkbox"
          name={name}
          defaultChecked={defaultChecked}
          className="mt-0.5 size-5 shrink-0 accent-primary"
          {...describe(name, error, hint)}
        />
        <span className="max-w-[60ch] font-semibold">{label}</span>
      </label>
      {hint && (
        <p id={hintId(name)} className="max-w-[60ch] pl-8 text-sm text-muted">
          {hint}
        </p>
      )}
      <FieldError name={name} error={error} />
    </div>
  );
}

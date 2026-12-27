import type { ReactNode } from "react";

export const inputClass =
  "min-h-13 w-full rounded-xl border border-control bg-surface px-3.5 py-2 text-base aria-invalid:border-emergency aria-invalid:ring-1 aria-invalid:ring-emergency";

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
    <p id={errorId(name)} className="animate-rise font-semibold text-emergency">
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
      <label htmlFor={name} className="font-display font-semibold">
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
  options: readonly { value: T; label: string; note?: string; picture?: ReactNode }[];
  defaultValue?: string;
}) {
  return (
    <fieldset className="flex min-w-0 flex-col gap-2" {...describe(name, error, hint)}>
      <legend className="mb-2 font-display text-section font-semibold">{label}</legend>
      {hint && (
        <p id={hintId(name)} className="max-w-[60ch] text-sm text-muted">
          {hint}
        </p>
      )}
      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(5.25rem,100%),1fr))] gap-2 sm:gap-3">
        {options.map((option) => (
          <label
            key={option.value}
            className="choice relative flex min-w-0 cursor-pointer flex-col items-center gap-2 rounded-2xl border border-control bg-surface px-2 pt-9 pb-4 text-center transition-colors duration-150 hover:border-primary has-checked:border-primary has-checked:bg-primary-soft has-checked:ring-1 has-checked:ring-primary"
          >
            <input
              type="radio"
              name={name}
              value={option.value}
              defaultChecked={defaultValue === option.value}
              required
              className="absolute top-3 right-3 size-5 accent-primary"
            />
            {option.picture}
            <span className="min-w-0">
              <span className="block font-display leading-tight font-semibold hyphens-auto">
                {option.label}
              </span>
              {option.note && (
                <span className="mt-1 block text-sm leading-tight text-muted">{option.note}</span>
              )}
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
      <label className="flex min-h-14 cursor-pointer items-start gap-3 rounded-2xl border border-control bg-surface p-4 transition-colors duration-150 hover:border-primary has-checked:border-primary has-checked:bg-primary-soft">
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
        <p id={hintId(name)} className="max-w-[60ch] px-1 pt-1 text-sm text-muted">
          {hint}
        </p>
      )}
      <FieldError name={name} error={error} />
    </div>
  );
}

import type { z } from "zod";

/** What a form gets back when it could not be saved: the problems and what had been typed. */
export type FormState = {
  errors: Record<string, string>;
  values: Record<string, string>;
  /** Changes on every attempt, so the fields are drawn again with the values above. */
  attempt: number;
};

export const EMPTY_FORM: FormState = { errors: {}, values: {}, attempt: 0 };

export function formError(formData: FormData, errors: Record<string, string>): FormState {
  const values: Record<string, string> = {};
  for (const [name, value] of formData) {
    if (typeof value === "string" && !name.startsWith("$ACTION")) values[name] = value;
  }
  return { errors, values, attempt: Date.now() };
}

export function parseForm<T extends z.ZodType>(
  schema: T,
  formData: FormData,
): { data: z.output<T>; error?: undefined } | { data?: undefined; error: FormState } {
  const result = schema.safeParse(Object.fromEntries(formData));
  if (result.success) return { data: result.data };
  const errors: Record<string, string> = {};
  for (const issue of result.error.issues) errors[String(issue.path[0])] ??= issue.message;
  return { error: formError(formData, errors) };
}

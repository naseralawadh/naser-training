/** Moves to the first field, in page order, that has an error. Returns false when there is none. */
export function focusFirstError(form: HTMLFormElement, errors: object) {
  const field = [...form.elements].find((e) => e instanceof HTMLInputElement && errors[e.name as keyof typeof errors]);
  if (field) (field as HTMLInputElement).focus();
  return Boolean(field);
}

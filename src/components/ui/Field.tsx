import type { ComponentProps } from "react";

interface Props extends ComponentProps<"input"> {
  id: string;
  label: string;
  hint?: string;
  error?: string;
}

export const inputLook =
  "min-h-11 w-full min-w-0 rounded-lg border border-[#7d9199] bg-white px-3 py-2 text-ink placeholder:text-muted";

export function Field({ id, label, hint, error, ...props }: Props) {
  const described = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(" ");
  return (
    <div className="min-w-0">
      <label htmlFor={id} className="mb-1 block font-medium">{label}</label>
      <input
        id={id}
        className={`${inputLook} ${error ? "border-danger" : ""}`}
        aria-invalid={error ? true : undefined}
        aria-describedby={described || undefined}
        {...props}
      />
      {hint && <p id={`${id}-hint`} className="mt-1 text-sm text-muted">{hint}</p>}
      {error && <p id={`${id}-error`} className="mt-1 text-sm font-medium text-danger">{error}</p>}
    </div>
  );
}

import type { FormField, FormTemplateData } from "@/data/forms";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

function SheetField({ lang, field }: { lang: Lang; field: FormField }) {
  return (
    <div className={`min-w-0 ${field.kind === "box" ? "sm:col-span-2 print:col-span-2" : ""}`}>
      <p className="font-medium">{field.label[lang]}</p>
      {field.kind === "choice" ? (
        <ul className="mt-1 flex flex-wrap gap-x-4 gap-y-1">
          {field.options?.map((option) => (
            <li key={option.en} className="flex items-center gap-1.5">
              <span aria-hidden="true" className="size-4 border border-ink" />
              {option[lang]}
            </li>
          ))}
        </ul>
      ) : (
        <div aria-hidden="true" className={field.kind === "box" ? "mt-1 h-20 border border-muted" : "h-8 border-b border-muted"} />
      )}
    </div>
  );
}

/** A blank form. This is the only part of the page that prints. */
export function FormSheet({ lang, form }: { lang: Lang; form: FormTemplateData }) {
  return (
    <article className="rounded-xl border border-line bg-white p-5 sm:p-8 print:border-0 print:p-0">
      <h3 className="text-2xl font-bold">{form.title[lang]}</h3>
      <p className="text-muted">{form.use[lang]}</p>
      <p className="mt-1 text-sm font-medium text-gold-ink">{dict[lang].onboarding.formsNote}</p>
      <div className="mt-6 grid gap-x-8 gap-y-5 sm:grid-cols-2 print:grid-cols-2">
        {form.fields.map((field) => <SheetField key={field.label.en} lang={lang} field={field} />)}
      </div>
      <div className="mt-10 grid gap-8 sm:grid-cols-3 print:grid-cols-3">
        {form.signatures.map((signature) => (
          <p key={signature.en} className="border-t border-ink pt-2 text-sm">{signature[lang]}</p>
        ))}
      </div>
    </article>
  );
}

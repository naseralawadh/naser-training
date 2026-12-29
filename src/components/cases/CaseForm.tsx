import { Button } from "@/components/ui/Button";
import { inputLook } from "@/components/ui/Field";
import { sampleCases } from "@/data/sampleCases";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

interface Props {
  lang: Lang;
  text: string;
  busy: boolean;
  onText: (value: string) => void;
  onSubmit: (value: string) => void;
}

export function CaseForm({ lang, text, busy, onText, onSubmit }: Props) {
  const t = dict[lang].cases;
  return (
    <form
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSubmit(text);
      }}
    >
      <div>
        <label htmlFor="case-text" className="mb-1 block font-medium">{t.label}</label>
        <textarea id="case-text" dir="auto" rows={4} maxLength={600} required aria-describedby="case-hint" className={`${inputLook} text-start sm:text-lg`} placeholder={t.placeholder} value={text} onChange={(e) => onText(e.target.value)} />
        <p id="case-hint" className="mt-1 text-sm text-muted">{t.hint}</p>
      </div>
      <Button type="submit" disabled={busy} className="sm:justify-self-start sm:px-8">{t.submit}</Button>
      <div>
        <p className="mb-2 text-muted">{t.samples}:</p>
        <div className="flex flex-wrap gap-2">
          {sampleCases.map((sample) => (
            <button key={sample.id} type="button" className="min-h-11 rounded-lg border border-line px-3 py-1.5 text-start text-brand hover:bg-brand-soft" onClick={() => onSubmit(sample.text[lang])}>
              {sample.title[lang]}
            </button>
          ))}
        </div>
      </div>
    </form>
  );
}

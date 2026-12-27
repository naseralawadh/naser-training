import { Button } from "@/components/ui/Button";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";
import { inputLook } from "@/components/ui/Field";
import { dict } from "@/lib/dict";
import type { Lang, SearchFilter } from "@/lib/types";

interface Props {
  lang: Lang;
  text: string;
  filter: SearchFilter;
  onText: (value: string) => void;
  onFilter: (value: SearchFilter) => void;
  onSearch: (query: string) => void;
}

export function SearchForm({ lang, text, filter, onText, onFilter, onSearch }: Props) {
  const t = dict[lang].advisor;
  const filters = Object.entries(t.filters) as [SearchFilter, string][];
  return (
    <form
      role="search"
      className="grid gap-4"
      onSubmit={(event) => {
        event.preventDefault();
        onSearch(text);
      }}
    >
      <div>
        <label htmlFor="law-search" className="mb-1 block font-medium">{t.label}</label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input id="law-search" type="search" dir="auto" maxLength={200} className={`${inputLook} text-start sm:text-lg`} placeholder={t.placeholder} value={text} onChange={(e) => onText(e.target.value)} />
          <Button type="submit" className="sm:px-8">{t.submit}</Button>
        </div>
      </div>
      <ChoiceGroup name="filter" label={t.filterLabel} hideLabel options={filters.map(([value, label]) => ({ value, label }))} value={filter} onChange={onFilter} />
      <div className="flex flex-wrap items-center gap-x-4">
        <span className="text-muted">{t.examplesLabel}:</span>
        {t.examples.map((example) => (
          <button key={example} type="button" className="min-h-11 text-brand underline underline-offset-4" onClick={() => onSearch(example)}>
            {example}
          </button>
        ))}
      </div>
    </form>
  );
}

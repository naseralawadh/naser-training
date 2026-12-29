import { Card } from "@/components/ui/Card";
import { SourceLink } from "@/components/ui/SourceLink";
import { shortLeave } from "@/data/shortLeave";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

export function ShortLeaveTable({ lang }: { lang: Lang }) {
  const t = dict[lang].onboarding.shortLeave;
  return (
    <section aria-labelledby="short-leave" className="mt-14">
      <h2 id="short-leave" className="text-2xl font-bold">{t.title}</h2>
      <p className="mt-1 mb-5 text-muted">{t.lead}</p>
      <Card>
        <table aria-labelledby="short-leave" className="w-full text-start">
          <thead>
            <tr className="border-b-2 border-line text-sm text-muted">
              <th scope="col" className="w-2/5 pe-4 pb-2 text-start font-medium">{t.item}</th>
              <th scope="col" className="pb-2 text-start font-medium">{t.limit}</th>
            </tr>
          </thead>
          <tbody>
            {shortLeave.rows.map(({ label, value, main }) => (
              <tr key={label.en} className="border-b border-line align-baseline">
                <th scope="row" className="py-3 pe-4 text-start font-medium">{label[lang]}</th>
                <td className={`py-3 ${main ? "text-xl font-bold text-brand" : ""}`}>{value[lang]}</td>
              </tr>
            ))}
          </tbody>
        </table>
        <p className="mt-4 text-sm text-muted">{t.note}</p>
        <SourceLink href={shortLeave.source}>{t.source}</SourceLink>
      </Card>
    </section>
  );
}

import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

export function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className="mt-16 border-t border-line bg-white print:hidden">
      <p className="mx-auto max-w-6xl px-4 py-6 text-sm text-muted sm:px-6">{dict[lang].footer}</p>
    </footer>
  );
}

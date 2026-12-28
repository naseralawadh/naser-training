import Image from "next/image";
import { SourceLink } from "@/components/ui/SourceLink";
import type { Book } from "@/lib/books";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

export function BookCard({ lang, book }: { lang: Lang; book: Book }) {
  const t = dict[lang].books;
  return (
    <li className="flex min-w-0 gap-4 rounded-xl border border-line bg-white p-4">
      {book.cover ? (
        <Image src={book.cover} alt="" width={80} height={120} unoptimized className="h-[120px] w-20 shrink-0 rounded object-cover" />
      ) : (
        <div aria-hidden="true" className="h-[120px] w-20 shrink-0 rounded bg-brand-soft" />
      )}
      <div className="min-w-0">
        <h3 className="line-clamp-3 font-bold break-words"><bdi>{book.title}</bdi></h3>
        <p className="line-clamp-2 text-sm break-words text-muted">
          <bdi>{book.authors.join(lang === "ar" ? "، " : ", ") || t.noAuthor}</bdi>
          {book.year && <> · {book.year}</>}
        </p>
        <SourceLink href={book.link}>{t.open}</SourceLink>
      </div>
    </li>
  );
}

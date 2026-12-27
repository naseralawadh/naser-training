import Link from "next/link";

export function ModuleRow({ href, title, text, action }: { href: string; title: string; text: string; action: string }) {
  return (
    <li>
      <Link href={href} className="group grid gap-2 border-b border-line py-6 sm:grid-cols-[14rem_1fr_auto] sm:items-baseline sm:gap-6">
        <h3 className="text-xl font-bold text-brand">{title}</h3>
        <p className="max-w-xl text-muted">{text}</p>
        <span className="font-semibold text-brand underline-offset-4 group-hover:underline">
          {action} <span aria-hidden="true" className="inline-block rtl:-scale-x-100">→</span>
        </span>
      </Link>
    </li>
  );
}

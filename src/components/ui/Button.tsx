import Link from "next/link";
import type { ComponentProps } from "react";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2 text-center font-semibold transition-colors disabled:opacity-50";
const looks = {
  primary: "bg-brand text-white hover:bg-brand-dark",
  gold: "bg-gold text-ink hover:bg-gold-light",
  outline: "border border-brand bg-white text-brand hover:bg-brand-soft",
  onDark: "border border-white/50 text-white hover:bg-white/10",
  danger: "bg-danger text-white hover:bg-[#8a221b]",
  quiet: "px-3 text-brand hover:bg-brand-soft",
};
type Look = keyof typeof looks;

export function Button({ look = "primary", className = "", ...props }: ComponentProps<"button"> & { look?: Look }) {
  return <button type="button" className={`${base} ${looks[look]} ${className}`} {...props} />;
}

export function ButtonLink({ look = "primary", className = "", ...props }: ComponentProps<typeof Link> & { look?: Look }) {
  return <Link className={`${base} ${looks[look]} ${className}`} {...props} />;
}

import type { ComponentProps } from "react";

export function Card({ className = "", ...props }: ComponentProps<"div">) {
  return <div className={`min-w-0 rounded-xl border border-line bg-white p-4 sm:p-6 ${className}`} {...props} />;
}

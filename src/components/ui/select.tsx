import type { SelectHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Select({
  className,
  children,
  ...props
}: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      className={cn(
        "min-h-11 w-full border border-line bg-white px-3 text-sm text-ink focus:border-accent focus:outline-none focus:ring-0",
        className
      )}
      {...props}
    >
      {children}
    </select>
  );
}

import type { InputHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Input({ className, ...props }: InputHTMLAttributes<HTMLInputElement>) {
  return (
    <input
      className={cn(
        "min-h-11 w-full border border-line bg-white px-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-0",
        className
      )}
      {...props}
    />
  );
}

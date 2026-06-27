import type { TextareaHTMLAttributes } from "react";
import { cn } from "@/lib/utils";

export function Textarea({
  className,
  ...props
}: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <textarea
      className={cn(
        "min-h-32 w-full resize-y border border-line bg-white px-3 py-3 text-sm text-ink placeholder:text-muted focus:border-accent focus:outline-none focus:ring-0",
        className
      )}
      {...props}
    />
  );
}

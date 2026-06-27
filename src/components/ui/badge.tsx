import type { HTMLAttributes } from "react";
import { cn } from "@/lib/utils";

type BadgeProps = HTMLAttributes<HTMLSpanElement> & {
  tone?: "default" | "accent" | "muted";
};

export function Badge({ className, tone = "default", ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        "pixel-regular inline-flex items-center border px-2 py-1 text-[10px]",
        tone === "accent" && "border-accent bg-accent text-white",
        tone === "default" && "border-ink bg-white text-ink",
        tone === "muted" && "border-line bg-panel text-muted",
        className
      )}
      {...props}
    />
  );
}

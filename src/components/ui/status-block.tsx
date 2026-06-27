import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type StatusBlockProps = {
  label: string;
  value: ReactNode;
  className?: string;
};

export function StatusBlock({ label, value, className }: StatusBlockProps) {
  return (
    <div className={cn("border border-line bg-white p-4", className)}>
      <p className="pixel-regular text-xs text-accent">{label}</p>
      <div className="mt-3 text-2xl font-semibold text-ink">{value}</div>
    </div>
  );
}

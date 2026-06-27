import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

type NoticeProps = {
  title: string;
  children: ReactNode;
  tone?: "default" | "error";
  className?: string;
};

export function Notice({ title, children, tone = "default", className }: NoticeProps) {
  return (
    <div
      className={cn(
        "border bg-white p-4",
        tone === "default" && "border-line",
        tone === "error" && "border-red-600",
        className
      )}
    >
      <p className={cn("pixel-regular text-xs", tone === "error" ? "text-red-600" : "text-accent")}>
        {title}
      </p>
      <div className="mt-2 text-sm leading-6 text-muted">{children}</div>
    </div>
  );
}

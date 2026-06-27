import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

type LinkButtonProps = ComponentProps<typeof Link> & {
  variant?: "primary" | "secondary" | "ghost";
  size?: "sm" | "md" | "icon";
  icon?: ReactNode;
};

const variants = {
  primary: "border-accent bg-accent text-white hover:bg-white hover:text-accent",
  secondary: "border-ink bg-white text-ink hover:border-accent hover:text-accent",
  ghost: "border-transparent bg-transparent text-ink hover:border-line hover:bg-panel"
};

const sizes = {
  sm: "min-h-9 px-3 text-xs",
  md: "min-h-11 px-4 text-sm",
  icon: "h-10 w-10 p-0"
};

export function LinkButton({
  className,
  variant = "secondary",
  size = "md",
  icon,
  children,
  ...props
}: LinkButtonProps) {
  return (
    <Link
      className={cn(
        "pixel-regular inline-flex shrink-0 items-center justify-center gap-2 border transition-colors",
        variants[variant],
        sizes[size],
        className
      )}
      {...props}
    >
      {icon}
      {children}
    </Link>
  );
}

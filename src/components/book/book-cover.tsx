import { BookIcon } from "@/components/ui/icons";
import { cn } from "@/lib/utils";

type BookCoverProps = {
  title: string;
  src?: string;
  className?: string;
  priority?: boolean;
};

export function BookCover({ title, src, className, priority = false }: BookCoverProps) {
  return (
    <div
      className={cn(
        "relative aspect-[2/3] overflow-hidden border border-ink bg-panel",
        className
      )}
    >
      {src ? (
        // A plain image keeps the app deployable without server image processing.
        <img
          alt={`Cover of ${title}`}
          className="h-full w-full object-cover"
          decoding="async"
          fetchPriority={priority ? "high" : "auto"}
          loading={priority ? "eager" : "lazy"}
          src={src}
        />
      ) : (
        <div className="flex h-full flex-col items-center justify-center gap-3 p-4 text-center text-muted">
          <BookIcon size={28} />
          <span className="pixel-regular text-xs leading-5">{title}</span>
        </div>
      )}
    </div>
  );
}

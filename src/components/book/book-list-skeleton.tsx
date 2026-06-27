import { Skeleton } from "@/components/ui/skeleton";

export function BookListSkeleton() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: 6 }).map((_, index) => (
        <div className="grid grid-cols-[92px_1fr] gap-4 border border-line bg-white p-3" key={index}>
          <Skeleton className="aspect-[2/3]" />
          <div className="space-y-3">
            <Skeleton className="h-5 w-3/4" />
            <Skeleton className="h-4 w-1/2" />
            <Skeleton className="h-12 w-full" />
            <Skeleton className="h-9 w-24" />
          </div>
        </div>
      ))}
    </div>
  );
}

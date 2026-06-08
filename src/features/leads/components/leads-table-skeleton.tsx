import { Skeleton } from "@/shared/ui";

export function LeadsTableSkeleton() {
  return (
    <div className="mx-4 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:mx-6">
      <div className="border-b border-slate-200 bg-slate-50 px-4 py-3">
        <Skeleton className="h-4 w-40" />
      </div>
      {Array.from({ length: 6 }).map((_, i) => (
        <div
          key={i}
          className="flex items-center gap-3 border-b border-slate-100 px-4 py-3 last:border-0"
        >
          <Skeleton className="h-7 w-7 rounded-full" />
          <Skeleton className="h-4 w-40" />
          <Skeleton className="ml-auto h-4 w-24" />
          <Skeleton className="h-5 w-16 rounded-full" />
          <Skeleton className="h-4 w-20" />
        </div>
      ))}
    </div>
  );
}

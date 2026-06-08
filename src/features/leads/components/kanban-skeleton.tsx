import { Skeleton } from "@/shared/ui";
import { STATUS_ORDER } from "../types";

export function KanbanSkeleton() {
  return (
    <div className="flex gap-4 overflow-hidden px-4 pb-4">
      {STATUS_ORDER.map((status) => (
        <div key={status} className="w-72 shrink-0">
          <div className="mb-2 flex items-center gap-2 px-1">
            <Skeleton className="h-2.5 w-2.5 rounded-full" />
            <Skeleton className="h-4 w-24" />
          </div>
          <div className="flex flex-col gap-2 rounded-2xl bg-slate-100/70 p-2">
            {Array.from({ length: 2 }).map((_, i) => (
              <div
                key={i}
                className="rounded-xl border border-slate-200 bg-white p-3"
              >
                <div className="flex gap-2.5">
                  <Skeleton className="h-7 w-7 rounded-full" />
                  <div className="flex-1 space-y-2">
                    <Skeleton className="h-3.5 w-3/4" />
                    <Skeleton className="h-3 w-1/2" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

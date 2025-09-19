import { Skeleton } from "@/components/ui/skeleton"

export default function ServiceRequestsLoading() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div>
          <Skeleton className="h-8 w-[250px]" />
          <Skeleton className="mt-2 h-4 w-[350px]" />
        </div>
        <Skeleton className="h-10 w-[150px]" />
      </div>

      <div className="flex flex-col gap-4 md:flex-row">
        <Skeleton className="h-10 w-full md:w-64" />
        <Skeleton className="h-10 w-full" />
      </div>

      <div className="space-y-4">
        {Array.from({ length: 3 }).map((_, i) => (
          <Skeleton key={i} className="h-[320px] w-full rounded-lg" />
        ))}
      </div>
    </div>
  )
}

import { Skeleton } from "@/components/ui/skeleton"; // Shadcn's Skeleton component

export default function PromptDetailSkeleton() {
  return (
    <div className="container mx-auto px-4 py-8">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12 animate-pulse">
        {/* Left Column: Image Skeleton */}
        <div className="w-full aspect-square relative rounded-lg">
          <Skeleton className="h-full w-full" />
        </div>

        {/* Right Column: Details Skeleton */}
        <div className="flex flex-col space-y-6">
          <div>
            <div className="flex flex-wrap gap-2 mb-4">
              <Skeleton className="h-6 w-20 rounded-full" />
              <Skeleton className="h-6 w-24 rounded-full" />
              <Skeleton className="h-6 w-16 rounded-full" />
            </div>
            <Skeleton className="h-9 w-3/4" />
          </div>

          {/* Author Info Skeleton */}
          <div className="flex items-center gap-3">
            <Skeleton className="h-12 w-12 rounded-full" />
            <div className="space-y-2">
              <Skeleton className="h-4 w-16" />
              <Skeleton className="h-5 w-32" />
            </div>
          </div>

          {/* Main Prompt Skeleton */}
          <div className="space-y-3">
            <Skeleton className="h-6 w-24" />
            <div className="p-4 bg-secondary rounded-md space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-5/6" />
            </div>
          </div>

          {/* Negative Prompt Skeleton */}
          <div className="space-y-3">
            <Skeleton className="h-6 w-32" />
            <div className="p-4 bg-secondary rounded-md space-y-2">
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-1/2" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

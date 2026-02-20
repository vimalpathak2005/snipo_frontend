// src/components/links/LinksSkeleton.tsx
export function LinksSkeleton() {
  return (
    <div className="space-y-4">
      {/* Stats Skeleton */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[1, 2, 3, 4].map((i) => (
          <div key={i} className="bg-muted rounded-lg p-4 animate-pulse">
            <div className="h-4 bg-muted-foreground/20 rounded w-1/2 mb-2"></div>
            <div className="h-6 bg-muted-foreground/20 rounded w-3/4"></div>
          </div>
        ))}
      </div>

      {/* Search Skeleton */}
      <div className="h-12 bg-muted rounded-lg animate-pulse"></div>

      {/* Links Skeleton */}
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <div key={i} className="bg-muted rounded-lg p-4 animate-pulse">
            <div className="flex justify-between items-start mb-3">
              <div className="space-y-2">
                <div className="h-5 bg-muted-foreground/20 rounded w-48"></div>
                <div className="h-4 bg-muted-foreground/20 rounded w-32"></div>
              </div>
              <div className="h-6 bg-muted-foreground/20 rounded w-16"></div>
            </div>
            <div className="h-4 bg-muted-foreground/20 rounded w-full mb-3"></div>
            <div className="flex justify-between">
              <div className="h-4 bg-muted-foreground/20 rounded w-20"></div>
              <div className="flex gap-2">
                <div className="h-8 bg-muted-foreground/20 rounded w-16"></div>
                <div className="h-8 bg-muted-foreground/20 rounded w-16"></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
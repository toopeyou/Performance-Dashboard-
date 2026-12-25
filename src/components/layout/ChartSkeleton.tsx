export default function ChartSkeleton() {
  return (
    <div role="status" aria-live="polite" aria-busy="true" className="animate-pulse rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950" >
      <span className="sr-only">Loading traffic chart...</span>
      <div className="h-5 w-40 rounded bg-zinc-200 dark:bg-zinc-800" />
      <div className="mt-6 flex h-48 items-end gap-3">
        {[45, 65, 40, 80, 55, 90, 70, 60, 85, 50].map(
          (height, index) => (
            <div  key={index} style={{ height: `${height}%` }} className="flex-1 rounded-t bg-zinc-200 dark:bg-zinc-800"/>
          )
        )}
      </div>
    </div>
  );
}

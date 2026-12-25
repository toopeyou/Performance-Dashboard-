import LazyAnalyticsChart from "@/components/lazy/LazyAnalyticsChart";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Analytics</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Track your application performance and traffic.
        </p>
      </div>

      <section className="grid gap-5 sm:grid-cols-2">
        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Total sessions</p>
          <h3 className="mt-2 text-3xl font-semibold">18,294</h3>
        </div>

        <div className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <p className="text-sm text-zinc-600 dark:text-zinc-400">Average duration</p>
          <h3 className="mt-2 text-3xl font-semibold">4m 32s</h3>
        </div>
      </section>

      <LazyAnalyticsChart />
    </div>
  );
}

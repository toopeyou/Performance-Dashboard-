import StatCard from "@/components/dashboards/StatCard";
const stats = [
  {
    title: "Total Visitors",
    value: "24,891",
    change: "+12.5%",
  },
  {
    title: "Page Views",
    value: "86,420",
    change: "+8.2%",
  },
  {
    title: "Conversion Rate",
    value: "8.42%",
    change: "+3.1%",
  },
  {
    title: "Bounce Rate",
    value: "32.8%",
    change: "-2.4%",
  },
];

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      <section>
        <h2 className="text-2xl font-semibold">
          Overview
        </h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Here is what's happening with your application.
        </p>
      </section>

      <section aria-label="Performance statistics" className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((stat) => (
          <StatCard key={stat.title} {...stat} />
        ))}
      </section>

      <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h2 className="font-semibold">Getting started</h2>
        <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
          Explore your dashboard and monitor application performance.
        </p>
      </section>
    </div>
  );
}

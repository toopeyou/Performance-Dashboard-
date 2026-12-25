type StatCardProps = {
  title: string;
  value: string;
  change: string;
};

export default function StatCard({title,value,change,}: StatCardProps) {
  return (
    <article className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950">
      <p className="text-sm text-zinc-600 dark:text-zinc-400">{title}</p>
      <div className="mt-3 flex items-end justify-between">
        <h2 className="text-2xl font-semibold tracking-tight">
          {value}
        </h2>

        <span className="text-sm font-medium text-emerald-600">
          {change}
        </span>
      </div>
    </article>
  );
}

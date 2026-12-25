
"use client";

const data = [
  35, 48, 42, 65, 55, 72, 60, 85,
  68, 92, 75, 105, 88, 115, 95, 125,
];

export default function AnalyticsChart() {
  const max = Math.max(...data);

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * 600;
      const y = 180 - (value / max) * 150;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <section className="rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
      <div className="mb-6">
        <h3 className="font-semibold">Traffic overview</h3>
      </div>

      <div className="w-full overflow-hidden">
        <svg
          className="h-auto w-full"
          viewBox="0 0 600 200"
          role="img"
          aria-labelledby="chart-title chart-description"
        >
          <title id="chart-title">Traffic overview chart</title>
          <desc id="chart-description">
            Visitor activity represented as a line chart.
          </desc>

          {[40, 80, 120, 160].map((y) => (
            <line
              key={y}
              x1="0"
              y1={y}
              x2="600"
              y2={y}
              stroke="currentColor"
              opacity="0.1"
              strokeDasharray="4 4"
            />
          ))}

          <polyline
            points={points}
            fill="none"
            stroke="#6366f1"
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>

      <div className="mt-4 flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
        <span>Start</span>
        <span>End</span>
      </div>
    </section>
  );
}

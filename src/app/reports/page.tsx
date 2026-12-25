const reports = [
  { name: "Monthly performance", date: "Dec 01, 2026", status: "Completed" },
  { name: "Traffic overview", date: "Dec 08, 2026", status: "Completed" },
  { name: "Conversion analysis", date: "Dec 15, 2026", status: "Processing" },
];

export default function ReportsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Reports</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          View and manage your generated reports.
        </p>
      </div>

      <div className="overflow-x-auto rounded-xl border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 text-zinc-600 dark:text-zinc-400 dark:border-zinc-800">
            <tr>
              <th scope="col" className="p-4 font-medium">Report</th>
              <th scope="col" className="p-4 font-medium">Date</th>
              <th scope="col" className="p-4 font-medium">Status</th>
            </tr>
          </thead>

          <tbody>
            {reports.map((report) => (
              <tr
                key={report.name}
                className="border-b border-zinc-100 last:border-0 dark:border-zinc-800"
              >
                <td className="p-4 font-medium">{report.name}</td>
                <td className="p-4 text-zinc-600 dark:text-zinc-400">{report.date}</td>
                <td className="p-4">
                  <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                    {report.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

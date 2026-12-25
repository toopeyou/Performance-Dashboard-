const mediaItems = [
  { name: "Dashboard preview", type: "Image" },
  { name: "Analytics overview", type: "Image" },
  { name: "Performance report", type: "Document" },
];

export default function MediaPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Media Library</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Manage your media assets.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {mediaItems.map((item) => (
          <article
            key={item.name}
            className="rounded-xl border border-zinc-200 bg-white p-5 dark:border-zinc-800 dark:bg-zinc-950"
          >
            <div className="mb-4 flex h-32 items-center justify-center rounded-lg bg-zinc-100 text-zinc-400 dark:bg-zinc-900">
              Media preview
            </div>

            <h3 className="font-medium">{item.name}</h3>
            <p className="mt-1 text-xs text-zinc-600 dark:text-zinc-400">{item.type}</p>
          </article>
        ))}
      </div>
    </div>
  );
}

export default function SettingsPage() {
  return (
    <div className="max-w-2xl space-y-6">
      <div>
        <h2 className="text-2xl font-semibold">Settings</h2>
        <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
          Manage your application preferences.
        </p>
      </div>
      <section className="space-y-4 rounded-xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
        <h3 className="font-semibold">General preferences</h3>
        <div>
          <label htmlFor="username" className="mb-2 block text-sm font-medium">
            Display name
          </label>
          <input id="username" type="text" defaultValue="User"
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:border-zinc-700"
          />
        </div>

        <div>
          <label htmlFor="email" className="mb-2 block text-sm font-medium">Email</label>
          <input id="email"  type="email" defaultValue="user@example.com"
            className="w-full rounded-lg border border-zinc-300 bg-transparent px-3 py-2 outline-none focus-visible:ring-2 focus-visible:ring-indigo-600 dark:border-zinc-700"
          />
        </div>
      </section>
    </div>
  );
}

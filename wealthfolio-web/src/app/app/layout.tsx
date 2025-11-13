export default function AppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="flex h-screen bg-zinc-100 font-sans text-zinc-900 dark:bg-black dark:text-zinc-50">
      {/* Sidebar */}
      <aside className="hidden w-64 flex-shrink-0 border-r border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950 md:block">
        <div className="flex h-16 items-center justify-center border-b border-zinc-200 dark:border-zinc-800">
          <span className="text-xl font-bold">Wealthfolio</span>
        </div>
        <nav className="p-4">
          <ul>
            <li><a href="/app/dashboard" className="block rounded-md px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900">Dashboard</a></li>
            <li><a href="/app/accounts" className="block rounded-md px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900">Accounts</a></li>
            <li><a href="/app/scenarios" className="block rounded-md px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900">Scenarios</a></li>
            <li><a href="/app/reports" className="block rounded-md px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900">Reports</a></li>
            <li><a href="/app/settings" className="block rounded-md px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:hover:bg-zinc-900">Settings</a></li>
          </ul>
        </nav>
      </aside>

      <div className="flex flex-1 flex-col">
        {/* Top bar */}
        <header className="flex h-16 flex-shrink-0 items-center justify-between border-b border-zinc-200 bg-white px-6 dark:border-zinc-800 dark:bg-zinc-950">
          <div>
            {/* Scenario Selector: Placeholder */}
            <span className="text-sm font-medium">Scenario: Base Plan</span>
          </div>
          <div className="flex items-center gap-4">
            <button className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
              Ask Wealthfolio
            </button>
            {/* User Menu: Placeholder */}
            <div className="h-8 w-8 rounded-full bg-zinc-300 dark:bg-zinc-700"></div>
          </div>
        </header>

        {/* Main Content */}
        <main className="flex-1 overflow-y-auto p-6">
          {children}
        </main>
      </div>
    </div>
  );
}

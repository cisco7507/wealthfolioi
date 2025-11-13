export default function ScenariosPage() {
  // Placeholder data
  const scenarios = [
    { id: 1, name: 'Base Plan', retirementAge: 65, status: 'On Track', lastUpdated: '2 days ago' },
    { id: 2, name: 'Retire at 60', retirementAge: 60, status: 'Needs Review', lastUpdated: '1 week ago' },
    { id: 3, name: 'Spouse Stops Working at 55', retirementAge: 65, status: 'At Risk', lastUpdated: '3 weeks ago' },
  ];

  const statusColors = {
    'On Track': 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    'Needs Review': 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    'At Risk': 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Scenarios</h1>
        <button className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
          New Scenario
        </button>
      </div>

      <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {scenarios.map((scenario) => (
          <div key={scenario.id} className="rounded-lg border border-zinc-200 bg-white p-6 shadow-sm dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-lg font-semibold">{scenario.name}</h2>
            <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">
              Retirement at age {scenario.retirementAge}
            </p>
            <div className="mt-4 flex items-center justify-between">
              <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${statusColors[scenario.status]}`}>
                {scenario.status}
              </span>
              <span className="text-xs text-zinc-500">{scenario.lastUpdated}</span>
            </div>
            <div className="mt-6 flex justify-end gap-2">
                 <a href={`/app/scenarios/${scenario.id}`} className="rounded-md bg-zinc-100 px-3 py-1.5 text-sm font-medium hover:bg-zinc-200 dark:bg-zinc-800 dark:hover:bg-zinc-700">
                    View
                </a>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

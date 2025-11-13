export default function AccountDetailPage({ params }: { params: { id: string } }) {
  // Placeholder data
  const account = {
    id: params.id,
    name: 'RRSP',
    type: 'RRSP',
    owner: 'User',
    institution: 'Wealthsimple',
    balance: '$450,678.12',
    currency: 'CAD',
  };

  const holdings = [
    { ticker: 'VCN', name: 'Vanguard FTSE Canada All Cap', assetClass: 'Equity', region: 'Canada', units: 1000, price: 45.50, marketValue: 45500, bookValue: 35000 },
    { ticker: 'XAW', name: 'iShares Core MSCI World ex CA', assetClass: 'Equity', region: 'International', units: 2500, price: 38.20, marketValue: 95500, bookValue: 70000 },
    { ticker: 'VAB', name: 'Vanguard Canadian Aggregate Bond', assetClass: 'Bond', region: 'Canada', units: 1200, price: 24.10, marketValue: 28920, bookValue: 30000 },
  ];

  return (
    <div>
      <h1 className="text-2xl font-bold">{account.name}</h1>

      <div className="mt-4 grid grid-cols-2 gap-4 text-sm text-zinc-600 dark:text-zinc-400 md:grid-cols-4">
        <div><strong>Type:</strong> {account.type}</div>
        <div><strong>Owner:</strong> {account.owner}</div>
        <div><strong>Institution:</strong> {account.institution}</div>
        <div><strong>Balance:</strong> {account.balance} {account.currency}</div>
      </div>

      <div className="mt-8">
        <div className="flex items-center justify-between">
            <h2 className="text-xl font-semibold">Holdings</h2>
            <div className="flex gap-2">
                 <button className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900">
                    Upload CSV
                </button>
                <button className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
                    Edit Holdings
                </button>
            </div>
        </div>
        <div className="mt-4 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
          <table className="w-full text-left text-sm">
            <thead className="border-b border-zinc-200 dark:border-zinc-800">
              <tr>
                <th className="px-4 py-3 font-medium">Ticker</th>
                <th className="px-4 py-3 font-medium">Name</th>
                <th className="px-4 py-3 font-medium">Asset Class</th>
                <th className="px-4 py-3 font-medium text-right">Market Value</th>
              </tr>
            </thead>
            <tbody>
              {holdings.map((holding) => (
                <tr key={holding.ticker} className="border-b border-zinc-200 last:border-none dark:border-zinc-800">
                  <td className="px-4 py-3">{holding.ticker}</td>
                  <td className="px-4 py-3">{holding.name}</td>
                  <td className="px-4 py-3">{holding.assetClass}</td>
                  <td className="px-4 py-3 text-right">${holding.marketValue.toLocaleString()}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-2">
         <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-lg font-semibold">Asset Allocation</h2>
            <div className="mt-4 h-48 flex items-center justify-center text-zinc-400">Pie Chart Placeholder</div>
        </div>
         <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-lg font-semibold">Region Allocation</h2>
            <div className="mt-4 h-48 flex items-center justify-center text-zinc-400">Pie Chart Placeholder</div>
        </div>
      </div>

    </div>
  );
}

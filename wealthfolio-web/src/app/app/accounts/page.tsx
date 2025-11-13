export default function AccountsPage() {
  // Placeholder data
  const accounts = [
    { id: 1, name: 'RRSP', type: 'RRSP', owner: 'User', balance: '$450,678.12', currency: 'CAD' },
    { id: 2, name: 'TFSA', type: 'TFSA', owner: 'User', balance: '$123,456.78', currency: 'CAD' },
    { id: 3, name: 'Joint Non-Registered', type: 'Non-Reg', owner: 'Joint', balance: '$78,910.11', currency: 'CAD' },
    { id: 4, name: 'US Brokerage', type: 'Non-Reg', owner: 'User', balance: '$55,123.45', currency: 'USD' },
  ];

  return (
    <div>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Accounts</h1>
        <div className="flex gap-2">
           <button className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900">
            Import CSV
          </button>
          <button className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
            Add Account
          </button>
        </div>
      </div>

      <div className="mt-6 rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
        <table className="w-full text-left text-sm">
          <thead className="border-b border-zinc-200 dark:border-zinc-800">
            <tr>
              <th className="px-4 py-3 font-medium">Account Name</th>
              <th className="px-4 py-3 font-medium">Type</th>
              <th className="px-4 py-3 font-medium">Owner</th>
              <th className="px-4 py-3 font-medium text-right">Balance</th>
              <th className="px-4 py-3 font-medium"></th>
            </tr>
          </thead>
          <tbody>
            {accounts.map((account) => (
              <tr key={account.id} className="border-b border-zinc-200 dark:border-zinc-800">
                <td className="px-4 py-3">{account.name}</td>
                <td className="px-4 py-3">{account.type}</td>
                <td className="px-4 py-3">{account.owner}</td>
                <td className="px-4 py-3 text-right">{account.balance} <span className="text-zinc-400">{account.currency}</span></td>
                <td className="px-4 py-3 text-right">
                  <a href={`/app/accounts/${account.id}`} className="font-medium hover:underline">View</a>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

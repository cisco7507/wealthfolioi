"use client";

import withAuth from '@/components/withAuth';

function DashboardPage() {
  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      {/* Main Column */}
      <div className="lg:col-span-2">
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
          {/* Net Worth Card */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Net Worth</h2>
            <p className="mt-1 text-3xl font-semibold">$1,234,567.89</p>
            <p className="mt-1 text-sm text-green-600">+2.5% vs last month</p>
          </div>

          {/* Asset Allocation Card */}
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-sm font-medium text-zinc-500 dark:text-zinc-400">Asset Allocation</h2>
            <div className="mt-2 h-32">{/* Placeholder for Pie Chart */}
              <div className="flex h-full items-center justify-center text-sm text-zinc-400">Pie Chart</div>
            </div>
          </div>
        </div>

        {/* Account Summary */}
        <div className="mt-6 rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-lg font-semibold">Account Summary</h2>
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-zinc-200 dark:border-zinc-800">
                <th className="py-2">Account</th>
                <th className="py-2">Type</th>
                <th className="py-2 text-right">Balance</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="py-2">Chequing</td>
                <td className="py-2">Non-Reg</td>
                <td className="py-2 text-right">$5,123.45</td>
              </tr>
              <tr>
                <td className="py-2">RRSP</td>
                <td className="py-2">Registered</td>
                <td className="py-2 text-right">$450,678.12</td>
              </tr>
                <tr>
                <td className="py-2">TFSA</td>
                <td className="py-2">Registered</td>
                <td className="py-2 text-right">$123,456.78</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Sidebar Column */}
      <div className="space-y-6">
        {/* Scenario Snapshot */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-lg font-semibold">Scenario: Base Plan</h2>
            <p className="mt-2 text-sm text-zinc-500">Retirement Age: 65</p>
            <p className="text-sm text-zinc-500">Annual Spending: $80,000</p>
            <div className="mt-4">
                <span className="text-lg font-semibold text-green-600">On Track</span>
            </div>
        </div>

        {/* Insights Feed */}
        <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
          <h2 className="text-lg font-semibold">Insights</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li>Your equity allocation is 82%, which is higher than typical for your age.</li>
            <li>You have an estimated $12,500 in unused TFSA contribution room.</li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export default withAuth(DashboardPage);

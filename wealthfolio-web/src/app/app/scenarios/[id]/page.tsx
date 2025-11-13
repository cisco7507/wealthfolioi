"use client";

import { useState } from 'react';

export default function ScenarioDetailPage({ params }: { params: { id: string } }) {
  const [activeTab, setActiveTab] = useState('overview');
  // Placeholder data
  const scenario = {
    id: params.id,
    name: 'Base Plan',
  };

  const TabButton = ({ tabName, label }) => (
    <button
      onClick={() => setActiveTab(tabName)}
      className={`px-4 py-2 text-sm font-medium ${
        activeTab === tabName
          ? 'border-b-2 border-zinc-900 text-zinc-900 dark:border-zinc-50 dark:text-zinc-50'
          : 'text-zinc-500 hover:text-zinc-700 dark:text-zinc-400 dark:hover:text-zinc-200'
      }`}
    >
      {label}
    </button>
  );

  return (
    <div>
        <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold">{scenario.name}</h1>
            <div className="flex gap-2">
                <button className="rounded-md border border-zinc-300 px-4 py-2 text-sm font-medium hover:bg-zinc-100 dark:border-zinc-700 dark:hover:bg-zinc-900">
                    Compare
                </button>
                 <button className="rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
                    Edit Scenario
                </button>
            </div>
      </div>

      <div className="mt-4 border-b border-zinc-200 dark:border-zinc-800">
        <nav className="-mb-px flex space-x-4">
          <TabButton tabName="overview" label="Overview" />
          <TabButton tabName="assumptions" label="Assumptions" />
          <TabButton tabName="cashflows" label="Cashflows" />
           <TabButton tabName="analysis" label="Analysis" />
        </nav>
      </div>

      <div className="mt-6">
        {activeTab === 'overview' && (
          <div className="grid grid-cols-1 gap-6">
             <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
                <h2 className="font-semibold">Portfolio Value Over Time</h2>
                <div className="mt-4 h-72 flex items-center justify-center text-zinc-400">Line Chart Placeholder</div>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
                <h2 className="font-semibold">Income vs Expenses</h2>
                <div className="mt-4 h-72 flex items-center justify-center text-zinc-400">Bar Chart Placeholder</div>
            </div>
          </div>
        )}
        {activeTab === 'assumptions' && (
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-lg font-semibold">Assumptions</h2>
            <ul className="mt-4 space-y-2 text-sm">
                <li><strong>Investment Return:</strong> 6.5%</li>
                <li><strong>Inflation Rate:</strong> 2.5%</li>
                <li><strong>Retirement Age:</strong> 65</li>
                <li><strong>Longevity:</strong> 95</li>
            </ul>
          </div>
        )}
        {activeTab === 'cashflows' && (
           <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-lg font-semibold">Cashflows</h2>
            <p className="mt-4 text-sm text-zinc-600">Placeholder for cashflow tables (contributions, withdrawals, etc.).</p>
          </div>
        )}
         {activeTab === 'analysis' && (
           <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-lg font-semibold">Analysis</h2>
            <p className="mt-4 text-sm text-zinc-600">Placeholder for stress tests and AI explanations.</p>
          </div>
        )}
      </div>
    </div>
  );
}

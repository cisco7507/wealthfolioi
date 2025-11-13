"use client";

import { useState } from 'react';

export default function ReportsPage() {
    const [reportType, setReportType] = useState('snapshot');
    const [selectedScenario, setSelectedScenario] = useState('base-plan');

  return (
    <div>
      <h1 className="text-2xl font-bold">Reports</h1>

      <div className="mt-6 flex flex-col gap-6 md:flex-row">
        {/* Report Generation Options */}
        <div className="w-full md:w-1/3">
          <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <h2 className="text-lg font-semibold">Generate Report</h2>

            <div className="mt-4">
              <label htmlFor="reportType" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Report Type</label>
              <select
                id="reportType"
                value={reportType}
                onChange={(e) => setReportType(e.target.value)}
                className="mt-1 block w-full rounded-md border-zinc-300 py-2 pl-3 pr-10 text-base focus:border-zinc-500 focus:outline-none focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900"
              >
                <option value="snapshot">Snapshot – Today</option>
                <option value="scenario">Scenario-based</option>
              </select>
            </div>

            {reportType === 'scenario' && (
              <div className="mt-4">
                <label htmlFor="scenario" className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">Select Scenario</label>
                <select
                    id="scenario"
                    value={selectedScenario}
                    onChange={(e) => setSelectedScenario(e.target.value)}
                    className="mt-1 block w-full rounded-md border-zinc-300 py-2 pl-3 pr-10 text-base focus:border-zinc-500 focus:outline-none focus:ring-zinc-500 dark:border-zinc-700 dark:bg-zinc-900"
                >
                  <option value="base-plan">Base Plan</option>
                  <option value="retire-60">Retire at 60</option>
                </select>
              </div>
            )}

            <button className="mt-6 w-full rounded-md bg-zinc-900 px-4 py-2 text-sm font-medium text-white hover:bg-zinc-800 dark:bg-zinc-50 dark:text-zinc-900 dark:hover:bg-zinc-200">
              Generate Report
            </button>
          </div>
        </div>

        {/* Report Preview */}
        <div className="w-full md:w-2/3">
          <div className="rounded-lg border border-zinc-200 bg-white dark:border-zinc-800 dark:bg-zinc-950">
            <div className="flex items-center justify-between border-b border-zinc-200 p-4 dark:border-zinc-800">
                <h2 className="text-lg font-semibold">Preview: Snapshot Report</h2>
                <div className="flex gap-2">
                    <button className="text-sm font-medium">Download PDF</button>
                    <button className="text-sm font-medium">Copy Text</button>
                </div>
            </div>
            <div className="p-6">
                <h3 className="text-xl font-bold">Financial Snapshot - {new Date().toLocaleDateString()}</h3>
                <div className="mt-4">
                    <h4 className="font-semibold">Net Worth</h4>
                    <p>$1,234,567.89</p>
                </div>
                 <div className="mt-4">
                    <h4 className="font-semibold">Asset Allocation</h4>
                    <p>Equities: 65%, Bonds: 25%, Cash: 10%</p>
                </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

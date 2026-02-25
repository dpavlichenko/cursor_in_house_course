import { useState } from 'react'
import { Card } from '../components/ui/Card'

function ChartPlaceholder({ title }: { title: string }) {
  const bars = [60, 80, 45, 90, 70, 55]
  return (
    <Card className="p-4">
      <h3 className="font-semibold mb-4 text-gray-900 dark:text-gray-100">{title}</h3>
      <div className="h-40 flex items-end gap-2">
        {bars.map((h, i) => (
          <div
            key={i}
            className="flex-1 bg-primary-500 dark:bg-primary-600 rounded-t transition-all"
            style={{ height: `${h}%` }}
          />
        ))}
      </div>
    </Card>
  )
}

function DataTablePlaceholder() {
  const rows = [
    { id: 1, name: 'Item A', value: 120 },
    { id: 2, name: 'Item B', value: 95 },
    { id: 3, name: 'Item C', value: 78 },
  ]
  return (
    <Card className="p-4 overflow-x-auto">
      <h3 className="font-semibold mb-4 text-gray-900 dark:text-gray-100">Data Table</h3>
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b border-gray-200 dark:border-gray-700">
            <th className="text-left py-2 text-gray-700 dark:text-gray-300">Name</th>
            <th className="text-right py-2 text-gray-700 dark:text-gray-300">Value</th>
          </tr>
        </thead>
        <tbody>
          {rows.map((row) => (
            <tr key={row.id} className="border-b border-gray-100 dark:border-gray-800">
              <td className="py-2 text-gray-900 dark:text-gray-100">{row.name}</td>
              <td className="py-2 text-right text-gray-600 dark:text-gray-400">{row.value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Card>
  )
}

export function DataVizDashboard() {
  const [dateRange, setDateRange] = useState('7d')

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Analytics
        </h1>
        <div className="flex gap-2">
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
          >
            <option value="7d">Last 7 days</option>
            <option value="30d">Last 30 days</option>
            <option value="90d">Last 90 days</option>
          </select>
          <button
            className="px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700"
          >
            Apply
          </button>
        </div>
      </div>
      <div className="grid gap-4 mb-8 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: 'Revenue', value: '$24,500', trend: 'up' },
          { label: 'Users', value: '1,234', trend: 'up' },
          { label: 'Orders', value: '89', trend: 'down' },
          { label: 'Conversion', value: '3.2%', trend: 'neutral' },
        ].map((kpi) => (
          <Card key={kpi.label} className="p-4">
            <p className="text-sm text-gray-500 dark:text-gray-400">{kpi.label}</p>
            <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
              {kpi.value}
            </p>
          </Card>
        ))}
      </div>
      <div className="grid gap-6 lg:grid-cols-2 mb-8">
        <ChartPlaceholder title="Sales Overview" />
        <ChartPlaceholder title="Traffic" />
      </div>
      <DataTablePlaceholder />
    </div>
  )
}

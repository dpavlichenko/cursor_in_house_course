interface ProgressChartProps {
  data: { label: string; value: number }[]
}

export function ProgressChart({ data }: ProgressChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1)
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
        Task Progress
      </h2>
      <div className="space-y-3">
        {data.map((item) => (
          <div key={item.label}>
            <div className="flex justify-between text-sm mb-1">
              <span className="text-gray-700 dark:text-gray-300">{item.label}</span>
              <span className="font-medium text-gray-900 dark:text-gray-100">
                {item.value}%
              </span>
            </div>
            <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-primary-600 rounded-full transition-all"
                style={{ width: `${(item.value / max) * 100}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

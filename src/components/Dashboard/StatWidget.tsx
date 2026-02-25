interface StatWidgetProps {
  label: string
  value: string | number
  trend?: 'up' | 'down' | 'neutral'
  icon?: React.ReactNode
}

export function StatWidget({ label, value, trend, icon }: StatWidgetProps) {
  const trendColor =
    trend === 'up'
      ? 'text-green-600 dark:text-green-400'
      : trend === 'down'
      ? 'text-red-600 dark:text-red-400'
      : 'text-gray-500 dark:text-gray-400'

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md border border-gray-200 dark:border-gray-700">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-gray-500 dark:text-gray-400">{label}</p>
          <p className="text-2xl font-bold text-gray-900 dark:text-gray-100 mt-1">
            {value}
          </p>
          {trend && (
            <span className={`text-xs font-medium ${trendColor}`}>
              {trend === 'up' && '↑'} {trend === 'down' && '↓'}
            </span>
          )}
        </div>
        {icon && (
          <div className="p-2 bg-primary-100 dark:bg-primary-900/30 rounded-lg text-primary-600 dark:text-primary-400">
            {icon}
          </div>
        )}
      </div>
    </div>
  )
}

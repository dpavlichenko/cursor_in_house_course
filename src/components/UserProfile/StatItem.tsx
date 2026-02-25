interface StatItemProps {
  label: string
  value: number | string
  'aria-label'?: string
}

export function StatItem({ label, value, 'aria-label': ariaLabel }: StatItemProps) {
  return (
    <div
      className="text-center"
      role="group"
      aria-label={ariaLabel ?? `${label}: ${value}`}
    >
      <div className="text-xl md:text-2xl font-bold text-gray-900 dark:text-gray-100">
        {value}
      </div>
      <div className="text-sm text-gray-500 dark:text-gray-400">{label}</div>
    </div>
  )
}

interface QuickActionsProps {
  onNewTask?: () => void
  onAddMember?: () => void
  onReport?: () => void
  onSchedule?: () => void
}

export function QuickActions({
  onNewTask,
  onAddMember,
  onReport,
  onSchedule,
}: QuickActionsProps) {
  const actions = [
    { label: 'New Task', onClick: onNewTask, icon: '➕' },
    { label: 'Add Member', onClick: onAddMember, icon: '👤' },
    { label: 'Report', onClick: onReport, icon: '📊' },
    { label: 'Schedule', onClick: onSchedule, icon: '📅' },
  ]

  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
        Quick Actions
      </h2>
      <div className="flex flex-wrap gap-2">
        {actions.map(({ label, onClick, icon }) => (
          <button
            key={label}
            onClick={onClick}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700 transition-colors"
          >
            <span aria-hidden>{icon}</span>
            {label}
          </button>
        ))}
      </div>
    </div>
  )
}

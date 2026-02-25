import { Activity } from '../../types/activity'

interface ActivityFeedProps {
  activities: Activity[]
}

const typeIcons: Record<Activity['type'], string> = {
  task_completed: '✓',
  member_added: '👤',
  comment: '💬',
  update: '📝',
}

export function ActivityFeed({ activities }: ActivityFeedProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
        Recent Activity
      </h2>
      <ul className="space-y-3">
        {activities.map((activity) => (
          <li
            key={activity.id}
            className="flex gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800"
          >
            <span
              className="flex-shrink-0 w-8 h-8 flex items-center justify-center rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-600 dark:text-primary-400"
              aria-hidden
            >
              {typeIcons[activity.type]}
            </span>
            <div className="min-w-0">
              <p className="text-sm text-gray-900 dark:text-gray-100">
                {activity.message}
              </p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mt-0.5">
                {activity.userName} · {activity.timestamp}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}

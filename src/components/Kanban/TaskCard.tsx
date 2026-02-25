import { Task } from '../../types/dashboard'
import { Badge } from '../ui/Badge'

interface KanbanTaskCardProps {
  task: Task
}

const priorityColors: Record<Task['priority'], 'success' | 'warning' | 'error'> = {
  low: 'success',
  medium: 'warning',
  high: 'error',
}

export function KanbanTaskCard({ task }: KanbanTaskCardProps) {
  return (
    <div
      className="p-4 rounded-lg bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 shadow-sm hover:shadow-md transition-shadow cursor-move"
      data-task-id={task.id}
      data-drag-placeholder
    >
      <h4 className="font-medium text-gray-900 dark:text-gray-100">
        {task.title}
      </h4>
      {task.description && (
        <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
          {task.description}
        </p>
      )}
      <div className="flex flex-wrap gap-1 mt-3">
        <Badge variant={priorityColors[task.priority]}>{task.priority}</Badge>
        {task.assignee && (
          <span className="text-xs text-gray-500 dark:text-gray-400">
            @{task.assignee}
          </span>
        )}
        {task.dueDate && (
          <span className="text-xs text-gray-500 dark:text-gray-400">
            Due: {task.dueDate}
          </span>
        )}
      </div>
    </div>
  )
}

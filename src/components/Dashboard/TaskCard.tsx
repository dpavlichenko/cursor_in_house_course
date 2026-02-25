import { Task } from '../../types/dashboard'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

interface TaskCardProps {
  task: Task
  onStatusChange?: (taskId: string, status: Task['status']) => void
}

const priorityColors: Record<Task['priority'], 'success' | 'warning' | 'error'> = {
  low: 'success',
  medium: 'warning',
  high: 'error',
}

const statusColors: Record<Task['status'], 'default' | 'info' | 'success'> = {
  todo: 'default',
  in_progress: 'info',
  done: 'success',
}

export function TaskCard({ task }: TaskCardProps) {
  return (
    <Card className="p-4 hover:shadow-lg transition-shadow">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold text-gray-900 dark:text-gray-100 truncate">
            {task.title}
          </h3>
          {task.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
              {task.description}
            </p>
          )}
        </div>
        <div className="flex gap-1 flex-shrink-0">
          <Badge variant={priorityColors[task.priority]}>{task.priority}</Badge>
          <Badge variant={statusColors[task.status]}>
            {task.status.replace('_', ' ')}
          </Badge>
        </div>
      </div>
      {(task.assignee || task.dueDate) && (
        <div className="mt-3 flex flex-wrap gap-2 text-xs text-gray-500 dark:text-gray-400">
          {task.assignee && <span>@{task.assignee}</span>}
          {task.dueDate && <span>Due: {task.dueDate}</span>}
        </div>
      )}
    </Card>
  )
}

import { Task } from '../../types/dashboard'
import { KanbanTaskCard } from './TaskCard'

interface BoardColumnProps {
  title: string
  status: Task['status']
  tasks: Task[]
  onAddTask?: (status: Task['status']) => void
}

export function BoardColumn({ title, tasks, onAddTask }: BoardColumnProps) {
  return (
    <div className="flex-shrink-0 w-72 rounded-xl bg-gray-100 dark:bg-gray-800 p-4">
      <div className="flex items-center justify-between mb-4">
        <h3 className="font-semibold text-gray-900 dark:text-gray-100">
          {title}
        </h3>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          {tasks.length}
        </span>
      </div>
      <div className="space-y-3 min-h-[200px]">
        {tasks.map((task) => (
          <KanbanTaskCard key={task.id} task={task} />
        ))}
      </div>
      <button
        onClick={() => onAddTask?.('todo')}
        className="w-full mt-3 py-2 rounded-lg border-2 border-dashed border-gray-300 dark:border-gray-600 text-gray-500 dark:text-gray-400 hover:border-primary-500 hover:text-primary-600 dark:hover:text-primary-400 transition-colors"
      >
        + Add task
      </button>
    </div>
  )
}

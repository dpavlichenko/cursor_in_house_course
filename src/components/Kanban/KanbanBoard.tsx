import { useState } from 'react'
import { BoardColumn } from './BoardColumn'
import { AddTaskModal } from './AddTaskModal'
import { Task } from '../../types/dashboard'

const COLUMNS: { status: Task['status']; title: string }[] = [
  { status: 'todo', title: 'Todo' },
  { status: 'in_progress', title: 'In Progress' },
  { status: 'done', title: 'Done' },
]

const initialTasks: Task[] = [
  { id: '1', title: 'Design mockups', status: 'todo', priority: 'high' },
  { id: '2', title: 'Write API docs', status: 'todo', priority: 'medium' },
  { id: '3', title: 'Implement auth', status: 'in_progress', priority: 'high', assignee: 'alex' },
  { id: '4', title: 'Fix mobile layout', status: 'done', priority: 'medium' },
]

export function KanbanBoard() {
  const [tasks, setTasks] = useState(initialTasks)
  const [modalOpen, setModalOpen] = useState(false)
  const [search, setSearch] = useState('')

  const filteredTasks = search
    ? tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.description?.toLowerCase().includes(search.toLowerCase())
      )
    : tasks

  const tasksByStatus = COLUMNS.reduce(
    (acc, col) => {
      acc[col.status] = filteredTasks.filter((t) => t.status === col.status)
      return acc
    },
    {} as Record<Task['status'], Task[]>
  )

  const handleAddTask = (title: string, description: string) => {
    setTasks((prev) => [
      ...prev,
      {
        id: String(Date.now()),
        title,
        description,
        status: 'todo',
        priority: 'medium',
      },
    ])
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
        <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
          Kanban Board
        </h1>
        <div className="flex gap-2">
          <input
            type="search"
            placeholder="Search tasks..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          />
          <button
            onClick={() => setModalOpen(true)}
            className="px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700"
          >
            Add Task
          </button>
        </div>
      </div>
      <div className="flex gap-6 overflow-x-auto pb-4">
        {COLUMNS.map((col) => (
          <BoardColumn
            key={col.status}
            title={col.title}
            status={col.status}
            tasks={tasksByStatus[col.status] ?? []}
            onAddTask={() => setModalOpen(true)}
          />
        ))}
      </div>
      <AddTaskModal
        isOpen={modalOpen}
        onClose={() => setModalOpen(false)}
        onAdd={handleAddTask}
      />
    </div>
  )
}

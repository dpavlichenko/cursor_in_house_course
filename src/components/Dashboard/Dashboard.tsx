import { useState } from 'react'
import { Sidebar } from './Sidebar'
import { Header } from './Header'
import { TaskCard } from './TaskCard'
import { StatWidget } from './StatWidget'
import { Task } from '../../types/dashboard'

const sampleTasks: Task[] = [
  {
    id: '1',
    title: 'Implement user authentication',
    description: 'Add login and registration flow',
    status: 'in_progress',
    priority: 'high',
    assignee: 'alex',
    dueDate: '2025-03-01',
  },
  {
    id: '2',
    title: 'Design product cards',
    description: 'Create responsive product card component',
    status: 'done',
    priority: 'medium',
    assignee: 'sam',
    dueDate: '2025-02-20',
  },
  {
    id: '3',
    title: 'Setup CI/CD pipeline',
    status: 'todo',
    priority: 'high',
  },
]

export function Dashboard() {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <div className="flex min-h-screen">
      <Sidebar isOpen={sidebarOpen} onClose={() => setSidebarOpen(false)} />
      <div className="flex-1 flex flex-col min-w-0">
        <Header onMenuClick={() => setSidebarOpen((o) => !o)} />
        <main className="flex-1 p-4 md:p-6 overflow-auto">
          <h1 className="text-2xl font-bold mb-6 text-gray-900 dark:text-gray-100">
            Task Dashboard
          </h1>
          <div className="grid gap-4 mb-8 sm:grid-cols-2 lg:grid-cols-4">
            <StatWidget label="Total Tasks" value={12} trend="up" />
            <StatWidget label="In Progress" value={5} />
            <StatWidget label="Completed" value={7} trend="up" />
            <StatWidget label="Overdue" value={0} trend="neutral" />
          </div>
          <div>
            <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
              Recent Tasks
            </h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {sampleTasks.map((task) => (
                <TaskCard key={task.id} task={task} />
              ))}
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}

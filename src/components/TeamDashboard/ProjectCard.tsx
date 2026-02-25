import { Project } from '../../types/project'
import { Card } from '../ui/Card'
import { Badge } from '../ui/Badge'

interface ProjectCardProps {
  project: Project
}

const statusColors: Record<Project['status'], 'success' | 'warning' | 'default'> = {
  active: 'success',
  on_hold: 'warning',
  completed: 'default',
}

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <Card className="p-4">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-semibold text-gray-900 dark:text-gray-100">
            {project.name}
          </h3>
          {project.description && (
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1 line-clamp-2">
              {project.description}
            </p>
          )}
        </div>
        <Badge variant={statusColors[project.status]}>{project.status.replace('_', ' ')}</Badge>
      </div>
      <div className="mt-3">
        <div className="flex justify-between text-sm mb-1">
          <span className="text-gray-500 dark:text-gray-400">Progress</span>
          <span className="font-medium text-gray-900 dark:text-gray-100">{project.progress}%</span>
        </div>
        <div className="h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
          <div
            className="h-full bg-primary-600 rounded-full transition-all"
            style={{ width: `${project.progress}%` }}
          />
        </div>
      </div>
    </Card>
  )
}

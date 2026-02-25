import { ProjectCard } from './ProjectCard'
import { Project } from '../../types/project'

interface ProjectOverviewProps {
  projects: Project[]
}

export function ProjectOverview({ projects }: ProjectOverviewProps) {
  const totalProgress = projects.length
    ? Math.round(
        projects.reduce((acc, p) => acc + p.progress, 0) / projects.length
      )
    : 0

  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
          Projects
        </h2>
        <span className="text-sm text-gray-500 dark:text-gray-400">
          Avg. {totalProgress}% complete
        </span>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </div>
    </div>
  )
}

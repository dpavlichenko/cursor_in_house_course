import { ProjectOverview } from './ProjectOverview'
import { TeamMembers } from './TeamMembers'
import { ProgressChart } from './ProgressChart'
import { ActivityFeed } from './ActivityFeed'
import { QuickActions } from './QuickActions'
import { Project } from '../../types/project'
import { TeamMember } from '../../types/team'
import { Activity } from '../../types/activity'

const sampleProjects: Project[] = [
  { id: '1', name: 'Website Redesign', status: 'active', progress: 65 },
  { id: '2', name: 'Mobile App', status: 'active', progress: 30 },
]

const sampleMembers: TeamMember[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    role: 'Lead',
    isOnline: true,
  },
  {
    id: '2',
    name: 'Sam Rivera',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sam',
    role: 'Designer',
    isOnline: true,
  },
  {
    id: '3',
    name: 'Jordan Taylor',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jordan',
    role: 'Developer',
    isOnline: false,
  },
]

const sampleActivities: Activity[] = [
  {
    id: '1',
    type: 'task_completed',
    message: 'Completed "Setup CI/CD pipeline"',
    userId: '1',
    userName: 'Alex',
    timestamp: '2 min ago',
  },
  {
    id: '2',
    type: 'member_added',
    message: 'Jordan joined the team',
    userId: '2',
    userName: 'Sam',
    timestamp: '1 hour ago',
  },
]

const progressData = [
  { label: 'Todo', value: 25 },
  { label: 'In Progress', value: 50 },
  { label: 'Done', value: 75 },
]

export function TeamDashboard() {
  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-100">
        Team Dashboard
      </h1>
      <div className="grid gap-8 lg:grid-cols-3">
        <div className="lg:col-span-2 space-y-8">
          <ProjectOverview projects={sampleProjects} />
          <TeamMembers members={sampleMembers} />
          <QuickActions />
        </div>
        <div className="space-y-8">
          <ProgressChart data={progressData} />
          <ActivityFeed activities={sampleActivities} />
        </div>
      </div>
    </div>
  )
}

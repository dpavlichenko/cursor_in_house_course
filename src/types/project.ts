export type ProjectStatus = 'active' | 'on_hold' | 'completed'

export interface Project {
  id: string
  name: string
  status: ProjectStatus
  progress: number
  description?: string
}

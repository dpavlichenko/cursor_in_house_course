export type ActivityType = 'task_completed' | 'member_added' | 'comment' | 'update'

export interface Activity {
  id: string
  type: ActivityType
  message: string
  userId: string
  userName: string
  timestamp: string
}

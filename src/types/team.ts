export interface TeamMember {
  id: string
  name: string
  avatarUrl: string
  role: string
  isOnline: boolean
}

export interface Team {
  id: string
  name: string
  members: TeamMember[]
}

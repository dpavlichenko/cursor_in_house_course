export interface UserStats {
  followers: number
  following: number
  posts: number
}

export interface User {
  id: string
  name: string
  username: string
  bio: string
  avatarUrl: string
  stats: UserStats
  isFollowing?: boolean
}

export interface Comment {
  id: string
  userId: string
  userName: string
  avatarUrl: string
  content: string
  timestamp: string
}

export interface Post {
  id: string
  userId: string
  userName: string
  userAvatarUrl: string
  content: string
  imageUrl?: string
  likes: number
  isLiked: boolean
  comments: Comment[]
  timestamp: string
}

import { Avatar } from '../ui/Avatar'

interface UserAvatarProps {
  userName: string
  avatarUrl?: string | null
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

export function UserAvatar({
  userName,
  avatarUrl,
  size = 'md',
  className = '',
}: UserAvatarProps) {
  return (
    <Avatar src={avatarUrl} alt={userName} size={size} className={className} />
  )
}

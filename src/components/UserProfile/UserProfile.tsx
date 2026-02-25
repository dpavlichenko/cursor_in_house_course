import { User } from '../../types/user'
import { Avatar } from '../ui/Avatar'
import { Button } from '../ui/Button'
import { Card } from '../ui/Card'
import { StatItem } from './StatItem'
import { formatNumber } from '../../utils/helpers'

interface UserProfileProps {
  user: User
  onFollow?: (userId: string) => void
  onMessage?: (userId: string) => void
  onEditProfile?: (userId: string) => void
}

export function UserProfile({ user, onFollow, onMessage, onEditProfile }: UserProfileProps) {
  return (
    <Card className="max-w-md mx-auto p-6 md:p-8 transition-shadow duration-200 hover:shadow-xl">
      <div className="flex flex-col items-center gap-4">
        <Avatar
          src={user.avatarUrl}
          alt={user.name}
          size="lg"
          className="ring-4 ring-primary-100 dark:ring-primary-900/50"
        />
        <div className="text-center">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900 dark:text-gray-100">
            {user.name}
          </h1>
          <p className="text-gray-500 dark:text-gray-400">@{user.username}</p>
        </div>
        {user.bio && (
          <p className="text-gray-600 dark:text-gray-300 text-center max-w-sm">
            {user.bio}
          </p>
        )}
        <div className="flex gap-8 w-full justify-center py-4 border-t border-b border-gray-200 dark:border-gray-700">
          <StatItem
            label="Followers"
            value={formatNumber(user.stats.followers)}
            aria-label={`${formatNumber(user.stats.followers)} followers`}
          />
          <StatItem
            label="Following"
            value={formatNumber(user.stats.following)}
            aria-label={`${formatNumber(user.stats.following)} following`}
          />
          <StatItem
            label="Posts"
            value={formatNumber(user.stats.posts)}
            aria-label={`${formatNumber(user.stats.posts)} posts`}
          />
        </div>
        <div className="flex flex-wrap gap-3 justify-center w-full">
          <Button
            variant={user.isFollowing ? 'secondary' : 'primary'}
            onClick={() => onFollow?.(user.id)}
            aria-label={user.isFollowing ? 'Unfollow user' : 'Follow user'}
          >
            {user.isFollowing ? 'Following' : 'Follow'}
          </Button>
          <Button
            variant="outline"
            onClick={() => onMessage?.(user.id)}
            aria-label="Send message"
          >
            Message
          </Button>
          {onEditProfile && (
            <Button
              variant="ghost"
              onClick={() => onEditProfile?.(user.id)}
              aria-label="Edit profile"
            >
              Edit Profile
            </Button>
          )}
        </div>
      </div>
    </Card>
  )
}

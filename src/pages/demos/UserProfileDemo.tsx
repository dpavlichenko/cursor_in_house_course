import { useState } from 'react'
import { UserProfile } from '../../components/UserProfile/UserProfile'
import { User } from '../../types/user'

const sampleUsers: User[] = [
  {
    id: '1',
    name: 'Alex Johnson',
    username: 'alexj',
    bio: 'Software developer and tech enthusiast. Building the future one commit at a time.',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    stats: { followers: 12500, following: 342, posts: 89 },
    isFollowing: false,
  },
  {
    id: '2',
    name: 'Sam Rivera',
    username: 'samrivera',
    bio: 'Designer, photographer, and coffee addict. Creating beautiful experiences.',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sam',
    stats: { followers: 8300, following: 120, posts: 156 },
    isFollowing: true,
  },
  {
    id: '3',
    name: 'Jordan Taylor',
    username: 'jordant',
    bio: 'Product manager. Turning ideas into reality.',
    avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=jordan',
    stats: { followers: 4200, following: 89, posts: 34 },
    isFollowing: false,
  },
]

export function UserProfileDemo() {
  const [users, setUsers] = useState(sampleUsers)

  const handleFollow = (userId: string) => {
    setUsers((prev) =>
      prev.map((u) =>
        u.id === userId ? { ...u, isFollowing: !u.isFollowing } : u
      )
    )
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-100">
        User Profiles
      </h1>
      <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
        {users.map((user) => (
          <UserProfile
            key={user.id}
            user={user}
            onFollow={handleFollow}
            onMessage={(id) => console.log('Message', id)}
          />
        ))}
      </div>
    </div>
  )
}

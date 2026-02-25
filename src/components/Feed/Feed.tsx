import { useState } from 'react'
import { PostCard } from './PostCard'
import { CreatePost } from './CreatePost'
import { Post } from '../../types/post'

const samplePosts: Post[] = [
  {
    id: '1',
    userId: '1',
    userName: 'Alex Johnson',
    userAvatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=alex',
    content: 'Just shipped a new feature! Super excited about the progress we are making.',
    imageUrl: 'https://images.unsplash.com/photo-1498050108023-c5249f4df085?w=600&h=400&fit=crop',
    likes: 24,
    isLiked: false,
    comments: [
      {
        id: 'c1',
        userId: '2',
        userName: 'Sam',
        avatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sam',
        content: 'Congrats! Looks great.',
        timestamp: '5 min ago',
      },
    ],
    timestamp: '2 hours ago',
  },
  {
    id: '2',
    userId: '2',
    userName: 'Sam Rivera',
    userAvatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=sam',
    content: 'Beautiful sunset today. Sometimes you need to step back and appreciate the small things.',
    likes: 42,
    isLiked: true,
    comments: [],
    timestamp: '5 hours ago',
  },
]

export function Feed() {
  const [posts, setPosts] = useState(samplePosts)

  const handleLike = (postId: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              likes: p.isLiked ? p.likes - 1 : p.likes + 1,
              isLiked: !p.isLiked,
            }
          : p
      )
    )
  }

  const handleComment = (postId: string, content: string) => {
    setPosts((prev) =>
      prev.map((p) =>
        p.id === postId
          ? {
              ...p,
              comments: [
                ...p.comments,
                {
                  id: `c-${Date.now()}`,
                  userId: 'current',
                  userName: 'You',
                  avatarUrl: '',
                  content,
                  timestamp: 'Just now',
                },
              ],
            }
          : p
      )
    )
  }

  const handleCreatePost = (content: string) => {
    setPosts((prev) => [
      {
        id: String(Date.now()),
        userId: 'current',
        userName: 'You',
        userAvatarUrl: 'https://api.dicebear.com/7.x/avataaars/svg?seed=user',
        content,
        likes: 0,
        isLiked: false,
        comments: [],
        timestamp: 'Just now',
      },
      ...prev,
    ])
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-100">
        Feed
      </h1>
      <CreatePost
        userAvatarUrl="https://api.dicebear.com/7.x/avataaars/svg?seed=user"
        userName="You"
        onSubmit={handleCreatePost}
      />
      <div className="mt-6 space-y-6">
        {posts.map((post) => (
          <PostCard
            key={post.id}
            post={post}
            onLike={handleLike}
            onComment={handleComment}
          />
        ))}
      </div>
      <p className="text-center text-gray-500 dark:text-gray-400 py-8">
        Infinite scroll placeholder
      </p>
    </div>
  )
}

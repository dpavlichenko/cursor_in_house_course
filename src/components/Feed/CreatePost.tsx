import { useState } from 'react'
import { Button } from '../ui/Button'
import { UserAvatar } from './UserAvatar'

interface CreatePostProps {
  userAvatarUrl: string
  userName: string
  onSubmit?: (content: string) => void
}

export function CreatePost({ userAvatarUrl, userName, onSubmit }: CreatePostProps) {
  const [content, setContent] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (content.trim()) {
      onSubmit?.(content.trim())
      setContent('')
    }
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 p-4"
    >
      <div className="flex gap-3">
        <UserAvatar userName={userName} avatarUrl={userAvatarUrl} size="md" />
        <div className="flex-1">
          <textarea
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="What's on your mind?"
            className="w-full px-4 py-3 rounded-lg border border-gray-300 dark:border-gray-600 bg-gray-50 dark:bg-gray-900 resize-none focus:ring-2 focus:ring-primary-500"
            rows={3}
            aria-label="Post content"
          />
          <div className="flex justify-end mt-2">
            <Button type="submit" disabled={!content.trim()}>
              Post
            </Button>
          </div>
        </div>
      </div>
    </form>
  )
}

import { useState } from 'react'
import { Comment } from '../../types/post'
import { UserAvatar } from './UserAvatar'

interface CommentSectionProps {
  comments: Comment[]
  onAddComment?: (content: string) => void
}

export function CommentSection({ comments, onAddComment }: CommentSectionProps) {
  const [newComment, setNewComment] = useState('')

  return (
    <div className="mt-4 border-t border-gray-200 dark:border-gray-700 pt-4">
      <div className="space-y-3">
        {comments.map((c) => (
          <div key={c.id} className="flex gap-3">
            <UserAvatar userName={c.userName} avatarUrl={c.avatarUrl} size="sm" />
            <div>
              <p className="text-sm font-medium text-gray-900 dark:text-gray-100">
                {c.userName}
              </p>
              <p className="text-sm text-gray-600 dark:text-gray-400">{c.content}</p>
              <p className="text-xs text-gray-500 dark:text-gray-500">{c.timestamp}</p>
            </div>
          </div>
        ))}
      </div>
      {onAddComment && (
        <div className="mt-4 flex gap-2">
          <input
            type="text"
            placeholder="Add a comment..."
            value={newComment}
            onChange={(e) => setNewComment(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' && newComment.trim()) {
                onAddComment(newComment)
                setNewComment('')
              }
            }}
            className="flex-1 px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800"
          />
          <button
            onClick={() => {
              if (newComment.trim()) {
                onAddComment(newComment)
                setNewComment('')
              }
            }}
            className="px-4 py-2 rounded-lg bg-primary-600 text-white hover:bg-primary-700"
          >
            Post
          </button>
        </div>
      )}
    </div>
  )
}

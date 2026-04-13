import { Post } from '../../types/post'
import { CommentSection } from './CommentSection'
import { UserAvatar } from './UserAvatar'

interface PostCardProps {
  post: Post
  onLike?: (postId: string) => void
  onComment?: (postId: string, content: string) => void
}

export function PostCard({ post, onLike, onComment }: PostCardProps) {
  const handleAddComment = (content: string) => {
    onComment?.(post.id, content)
  }

  return (
    <article className="bg-white dark:bg-gray-800 rounded-xl shadow-md border border-gray-200 dark:border-gray-700 overflow-hidden">
      <div className="p-4 flex items-center gap-3">
        <UserAvatar userName={post.userName} avatarUrl={post.userAvatarUrl} size="md" />
        <div>
          <p className="font-semibold text-gray-900 dark:text-gray-100">
            {post.userName}
          </p>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            {post.timestamp}
          </p>
        </div>
      </div>
      <div className="px-4 pb-2">
        <p className="text-gray-900 dark:text-gray-100">{post.content}</p>
      </div>
      {post.imageUrl && (
        <div className="aspect-video">
          <img
            src={post.imageUrl}
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
      )}
      <div className="px-4 py-2 flex gap-6">
        <button
          onClick={() => onLike?.(post.id)}
          className={`flex items-center gap-1 ${
            post.isLiked ? 'text-red-500' : 'text-gray-500 hover:text-red-500'
          }`}
          aria-label={post.isLiked ? 'Unlike' : 'Like'}
        >
          <span>❤️</span>
          <span>{post.likes}</span>
        </button>
        <span className="text-gray-500 flex items-center gap-1">
          💬 {post.comments.length}
        </span>
        <button
          className="text-gray-500 hover:text-primary-600"
          aria-label="Share"
        >
          Share
        </button>
      </div>
      <div className="px-4 pb-4">
        <CommentSection
          comments={post.comments}
          onAddComment={onComment ? handleAddComment : undefined}
        />
      </div>
    </article>
  )
}

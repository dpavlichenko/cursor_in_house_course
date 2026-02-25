interface AvatarProps {
  src?: string | null
  alt: string
  size?: 'sm' | 'md' | 'lg'
  className?: string
}

const sizeClasses = {
  sm: 'w-8 h-8 text-sm',
  md: 'w-12 h-12 text-base',
  lg: 'w-20 h-20 text-2xl',
}

export function Avatar({ src, alt, size = 'md', className = '' }: AvatarProps) {
  const sizeClass = sizeClasses[size]
  return (
    <div
      className={`
        ${sizeClass} rounded-full overflow-hidden flex-shrink-0
        bg-gray-200 dark:bg-gray-700 flex items-center justify-center
        text-gray-600 dark:text-gray-300 font-medium
        ${className}
      `}
      role="img"
      aria-label={alt}
    >
      {src ? (
        <img src={src} alt={alt} className="w-full h-full object-cover" />
      ) : (
        <span>{alt.charAt(0).toUpperCase()}</span>
      )}
    </div>
  )
}

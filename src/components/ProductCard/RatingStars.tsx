interface RatingStarsProps {
  value: number
  max?: number
  count?: number
  ariaLabel?: string
}

export function RatingStars({ value, max = 5, count, ariaLabel }: RatingStarsProps) {
  const fullStars = Math.floor(value)
  const hasHalf = value % 1 >= 0.5
  const emptyStars = max - fullStars - (hasHalf ? 1 : 0)

  const label = ariaLabel ?? (count != null
    ? `Rating: ${value} out of ${max} stars, ${count} reviews`
    : `Rating: ${value} out of ${max} stars`)

  return (
    <div className="flex items-center gap-1" role="img" aria-label={label}>
      <div className="flex">
        {Array.from({ length: fullStars }).map((_, i) => (
          <span key={`full-${i}`} className="text-amber-400" aria-hidden>
            ★
          </span>
        ))}
        {hasHalf && (
          <span className="text-amber-400" aria-hidden>
            ★
          </span>
        )}
        {Array.from({ length: emptyStars }).map((_, i) => (
          <span key={`empty-${i}`} className="text-gray-300 dark:text-gray-600" aria-hidden>
            ★
          </span>
        ))}
      </div>
      {count != null && (
        <span className="text-sm text-gray-500 dark:text-gray-400 ml-1">
          ({count})
        </span>
      )}
    </div>
  )
}

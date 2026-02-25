import { HTMLAttributes } from 'react'

interface CardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'elevated'
}

export function Card({ variant = 'default', className = '', children, ...props }: CardProps) {
  const baseClasses = 'rounded-xl overflow-hidden'
  const variantClasses = variant === 'elevated'
    ? 'bg-white dark:bg-gray-800 shadow-lg'
    : 'bg-white dark:bg-gray-800 shadow-md border border-gray-200 dark:border-gray-700'

  return (
    <div
      className={`${baseClasses} ${variantClasses} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}

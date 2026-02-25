import { useRef, useEffect } from 'react'
import { NavLink } from 'react-router-dom'
import { Avatar } from '../ui/Avatar'

interface UserDropdownProps {
  isOpen: boolean
  onClose: () => void
  onToggle: () => void
}

const menuItems: { label: string; path?: string }[] = [
  { label: 'Profile', path: '/profiles' },
  { label: 'Settings', path: '/settings' },
]

export function UserDropdown({ isOpen, onClose, onToggle }: UserDropdownProps) {
  const containerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    function handleClickOutside(e: MouseEvent) {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        onClose()
      }
    }
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside)
      return () => document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isOpen, onClose])

  return (
    <div className="relative" ref={containerRef}>
      <button
        onClick={onToggle}
        className="flex items-center gap-2 rounded-full p-1 hover:bg-gray-100 dark:hover:bg-gray-800 transition-colors"
        aria-expanded={isOpen}
        aria-haspopup="true"
        aria-label="User menu"
      >
        <Avatar
          src="https://api.dicebear.com/7.x/avataaars/svg?seed=user"
          alt="User"
          size="sm"
        />
      </button>
      {isOpen && (
        <div
          className="absolute right-0 mt-2 w-48 py-2 bg-white dark:bg-gray-800 rounded-lg shadow-lg border border-gray-200 dark:border-gray-700 z-50"
          role="menu"
        >
          {menuItems.map((item) =>
            item.path ? (
              <NavLink
                key={item.label}
                to={item.path}
                className="block px-4 py-2 text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700"
                role="menuitem"
                onClick={onClose}
              >
                {item.label}
              </NavLink>
            ) : null
          )}
        </div>
      )}
    </div>
  )
}

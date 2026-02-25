export interface NavItem {
  label: string
  path: string
}

export const NAV_ITEMS: NavItem[] = [
  { label: 'Login', path: '/login' },
  { label: 'Profiles', path: '/profiles' },
  { label: 'Products', path: '/products' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Settings', path: '/settings' },
  { label: 'Analytics', path: '/analytics' },
  { label: 'Team', path: '/team' },
  { label: 'Kanban', path: '/kanban' },
  { label: 'Feed', path: '/feed' },
]

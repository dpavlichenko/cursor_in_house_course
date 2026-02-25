interface ToggleSwitchProps {
  checked: boolean
  onChange: (checked: boolean) => void
  label: string
  id?: string
}

export function ToggleSwitch({ checked, onChange, label, id }: ToggleSwitchProps) {
  const inputId = id ?? `toggle-${Math.random().toString(36).slice(2)}`
  return (
    <label htmlFor={inputId} className="flex items-center justify-between gap-4 cursor-pointer">
      <span className="text-gray-700 dark:text-gray-300">{label}</span>
      <div className="relative w-11 h-6">
        <input
          id={inputId}
          type="checkbox"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          className="sr-only peer"
          role="switch"
          aria-checked={checked}
        />
        <div className="absolute inset-0 rounded-full bg-gray-200 dark:bg-gray-700 peer-checked:bg-primary-600 transition-colors duration-200" />
        <div className="absolute left-1 top-1 w-4 h-4 bg-white rounded-full shadow transition-transform duration-200 peer-checked:translate-x-5" />
      </div>
    </label>
  )
}

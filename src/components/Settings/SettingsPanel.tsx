import { useState } from 'react'
import { SettingsTabs } from './SettingsTabs'
import { ToggleSwitch } from './ToggleSwitch'
import { Button } from '../ui/Button'

const TABS = [
  { id: 'profile', label: 'Profile' },
  { id: 'notifications', label: 'Notifications' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'appearance', label: 'Appearance' },
]

export function SettingsPanel() {
  const [activeTab, setActiveTab] = useState('profile')
  const [emailNotif, setEmailNotif] = useState(true)
  const [pushNotif, setPushNotif] = useState(false)
  const [profilePublic, setProfilePublic] = useState(true)
  const [name, setName] = useState('Alex Johnson')
  const [email, setEmail] = useState('alex@example.com')
  const [saved, setSaved] = useState(false)

  const handleSave = () => {
    setSaved(true)
    setTimeout(() => setSaved(false), 2000)
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8 text-gray-900 dark:text-gray-100">
        Settings
      </h1>
      <SettingsTabs tabs={TABS} activeTab={activeTab} onTabChange={setActiveTab} />
      <div
        role="tabpanel"
        id={`panel-${activeTab}`}
        aria-labelledby={`tab-${activeTab}`}
        className="py-6"
      >
        {activeTab === 'profile' && (
          <div className="space-y-4">
            <div>
              <label htmlFor="settings-name" className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                Display Name
              </label>
              <input
                id="settings-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              />
            </div>
            <div>
              <label htmlFor="settings-email" className="block text-sm font-medium mb-1 text-gray-700 dark:text-gray-300">
                Email
              </label>
              <input
                id="settings-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full px-4 py-2 rounded-lg border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-gray-100"
              />
            </div>
          </div>
        )}
        {activeTab === 'notifications' && (
          <div className="space-y-4">
            <ToggleSwitch
              checked={emailNotif}
              onChange={setEmailNotif}
              label="Email notifications"
            />
            <ToggleSwitch
              checked={pushNotif}
              onChange={setPushNotif}
              label="Push notifications"
            />
          </div>
        )}
        {activeTab === 'privacy' && (
          <div className="space-y-4">
            <ToggleSwitch
              checked={profilePublic}
              onChange={setProfilePublic}
              label="Public profile"
            />
          </div>
        )}
        {activeTab === 'appearance' && (
          <div className="space-y-4">
            <p className="text-gray-600 dark:text-gray-400">
              Use the theme toggle in the header to switch between light and dark mode.
            </p>
          </div>
        )}
        <div className="flex gap-3 mt-6">
          <Button onClick={handleSave}>{saved ? 'Saved!' : 'Save'}</Button>
          <Button variant="secondary">Cancel</Button>
        </div>
      </div>
    </div>
  )
}

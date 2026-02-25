import { TeamMember } from '../../types/team'
import { Avatar } from '../ui/Avatar'

interface TeamMembersProps {
  members: TeamMember[]
}

export function TeamMembers({ members }: TeamMembersProps) {
  return (
    <div>
      <h2 className="text-lg font-semibold mb-4 text-gray-900 dark:text-gray-100">
        Team
      </h2>
      <div className="flex flex-wrap gap-4">
        {members.map((member) => (
          <div
            key={member.id}
            className="flex items-center gap-3 p-3 rounded-lg bg-gray-50 dark:bg-gray-800"
          >
            <div className="relative">
              <Avatar src={member.avatarUrl} alt={member.name} size="md" />
              {member.isOnline && (
                <span
                  className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-green-500 rounded-full border-2 border-white dark:border-gray-800"
                  aria-label="Online"
                />
              )}
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-gray-100">
                {member.name}
              </p>
              <p className="text-sm text-gray-500 dark:text-gray-400">
                {member.role}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

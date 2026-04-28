import React from 'react'
import { FastForward, GraduationCap, Bug, Zap } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'

const modes = [
  { id: 'beginner', icon: GraduationCap, label: 'Beginner' },
  { id: 'fast', icon: FastForward, label: 'Fast' },
  { id: 'interview', icon: Zap, label: 'Interview' },
  { id: 'debug', icon: Bug, label: 'Debug' },
]

const ModeSelector = () => {
  const { mode, setMode } = useAppStore()

  return (
    <div className="flex items-center bg-gray-100 dark:bg-gray-800/80 rounded-lg p-1 border border-gray-300 dark:border-gray-700">
      {modes.map((m) => {
        const Icon = m.icon
        const isActive = mode === m.id
        return (
          <button
            key={m.id}
            onClick={() => setMode(m.id)}
            className={`flex items-center px-3 py-1.5 rounded-md transition-all text-[13px] font-medium ${
              isActive 
                ? 'bg-white dark:bg-gray-700 shadow-sm text-blue-600 dark:text-blue-400' 
                : 'text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600/50'
            }`}
            title={m.label}
          >
            <Icon size={14} className={`${isActive ? 'mr-1.5' : 'mx-auto'}`} />
            {isActive && m.label}
          </button>
        )
      })}
    </div>
  )
}

export default ModeSelector

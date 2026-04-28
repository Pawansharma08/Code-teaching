import React from 'react'
import { Play, Pause, Square, RotateCcw, Moon, Sun, MonitorPlay } from 'lucide-react'
import { useAppStore } from '../store/useAppStore'
import { useWebSocket } from '../hooks/useWebSocket'
import ModeSelector from './ModeSelector'
import { getLanguageDefault } from '../utils/animationHelpers'

const TopBar = () => {
  const { 
    language, setLanguage, isRunning, setIsRunning, isPaused, 
    setIsPaused, code, setCode, reset, theme, setTheme, isWsConnected
  } = useAppStore()
  
  const { executeCode } = useWebSocket()

  const handleRun = () => {
    if (isRunning) {
      if (isPaused) {
        setIsPaused(false)
      } else {
        setIsPaused(true)
      }
    } else {
      reset()
      setIsRunning(true)
      executeCode(code, language)
    }
  }

  const handleStop = () => {
    reset()
  }

  const handleLanguageChange = (e) => {
    const lang = e.target.value
    setLanguage(lang)
    setCode(getLanguageDefault(lang))
  }

  return (
    <div className="h-[60px] glass-panel rounded-none border-b border-gray-200 dark:border-gray-800 flex items-center justify-between px-4 z-10 relative">
      <div className="flex items-center space-x-4">
        <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-500 to-purple-500 flex items-center gap-2">
          <MonitorPlay className="text-blue-500" />
          CodeTeacher
        </h1>
        
        <select 
          value={language}
          onChange={handleLanguageChange}
          className="bg-gray-100 dark:bg-gray-800 border border-gray-300 dark:border-gray-700 rounded-md px-3 py-1.5 text-sm outline-none focus:ring-1 focus:ring-blue-500"
        >
          <option value="python">Python</option>
          <option value="javascript">JavaScript</option>
          <option value="java">Java</option>
          <option value="cpp">C++</option>
        </select>
        
        {!isWsConnected && (
          <span className="text-[10px] uppercase font-bold text-red-500 px-2 py-0.5 rounded bg-red-100 dark:bg-red-900/30">
            Backend Disconnected
          </span>
        )}
      </div>

      <div className="flex items-center space-x-4">
        <ModeSelector />
        
        <div className="flex items-center space-x-2 bg-gray-100 dark:bg-gray-800/80 rounded-lg p-1 border border-gray-300 dark:border-gray-700">
          <button 
            onClick={handleRun}
            className={`flex items-center px-4 py-1.5 text-sm rounded-md font-medium transition-colors ${
              isRunning && !isPaused
                ? 'bg-yellow-500 text-white hover:bg-yellow-600 shadow-sm'
                : 'bg-blue-600 text-white hover:bg-blue-700 shadow-sm'
            }`}
          >
            {isRunning && !isPaused ? <Pause size={16} className="mr-2" /> : <Play size={16} className="mr-2 fill-current" />}
            {isRunning ? (isPaused ? 'Resume' : 'Pause') : 'Run'}
          </button>
          
          <button 
            onClick={handleStop}
            disabled={!isRunning}
            className="p-1.5 text-red-500 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-md disabled:opacity-50 transition-colors"
          >
            <Square size={18} className="fill-current" />
          </button>
          
          <button 
            onClick={reset}
            className="p-1.5 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-700 rounded-md transition-colors"
            title="Reset"
          >
            <RotateCcw size={18} />
          </button>
        </div>

        <button 
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="p-2 rounded-full hover:bg-gray-200 dark:hover:bg-gray-800 transition-colors text-gray-600 dark:text-gray-300"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
    </div>
  )
}

export default TopBar

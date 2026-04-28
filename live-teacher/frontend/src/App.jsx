import React from 'react'
import TopBar from './components/TopBar'
import CodeEditor from './components/CodeEditor'
import AnimationPanel from './components/AnimationPanel'
import ConsoleOutput from './components/ConsoleOutput'
import AITeacherPanel from './components/AITeacherPanel'
import { useExecution } from './hooks/useExecution'

function App() {
  // Initialize execution hook
  useExecution()

  return (
    <div className="h-full flex flex-col bg-gray-50 dark:bg-gray-900 text-gray-900 dark:text-gray-100 font-sans">
      <TopBar />
      
      <div className="flex-1 flex overflow-hidden relative">
        <div className="w-1/2 h-full">
          <CodeEditor />
        </div>
        <div className="w-1/2 h-full relative">
          <AnimationPanel />
        </div>
        
        <AITeacherPanel />
      </div>
      
      <ConsoleOutput />
    </div>
  )
}

export default App

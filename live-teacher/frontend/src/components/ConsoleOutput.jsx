import React, { useRef, useEffect } from 'react'
import { useAppStore } from '../store/useAppStore'
import { Terminal, Trash2 } from 'lucide-react'

const ConsoleOutput = () => {
  const { consoleOutput, clearConsole } = useAppStore()
  const scrollRef = useRef(null)

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight
    }
  }, [consoleOutput])

  return (
    <div className="h-[200px] bg-[#0d1117] flex flex-col font-mono text-sm border-t border-gray-800 z-10 relative shadow-[0_-10px_20px_rgba(0,0,0,0.2)]">
      <div className="flex items-center justify-between px-4 py-1.5 bg-[#161b22] text-gray-400 text-xs border-b border-gray-800">
        <div className="flex items-center font-bold tracking-wider uppercase">
          <Terminal size={14} className="mr-2 text-green-500" />
          Terminal
        </div>
        <button 
          onClick={clearConsole}
          className="p-1 hover:text-white transition-colors"
          title="Clear Console"
        >
          <Trash2 size={14} />
        </button>
      </div>
      <div 
        ref={scrollRef}
        className="flex-1 p-4 overflow-y-auto custom-scrollbar text-gray-300 bg-[#0d1117]"
      >
        {consoleOutput.length === 0 ? (
          <span className="text-gray-600 italic">Program output will appear here...</span>
        ) : (
          <pre className="whitespace-pre-wrap break-all leading-relaxed font-mono">
            {consoleOutput.join('')}
          </pre>
        )}
      </div>
    </div>
  )
}

export default ConsoleOutput

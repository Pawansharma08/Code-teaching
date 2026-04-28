import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'
import { Layout } from 'lucide-react'

const DSVisualizer = () => {
  const { steps, currentStepIndex } = useAppStore()
  
  const step = steps[currentStepIndex]
  if (!step) return null
  
  const vars = step.local_vars
  
  // Try to parse mock arrays for visualization
  const arrays = Object.entries(vars).filter(([k,v]) => v.startsWith('[') && v.endsWith(']'))
                                   .map(([k,v]) => ({ name: k, elements: v.slice(1,-1).split(',').filter(x => x.trim())}))

  return (
    <div className="glass-panel p-4 rounded-xl border border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 flex-1">
      <div className="flex items-center space-x-2 border-b border-gray-100 dark:border-gray-700 pb-3 mb-4">
        <Layout size={16} className="text-purple-500" />
        <h3 className="text-xs font-bold uppercase tracking-wider text-gray-500 dark:text-gray-400">Memory Visualizer</h3>
      </div>
      
      {arrays.length > 0 ? arrays.map((arr, idx) => (
        <div key={idx} className="mb-6 bg-gray-50 dark:bg-gray-900/50 p-4 rounded-lg">
          <div className="text-xs font-mono font-bold mb-3 text-purple-600 dark:text-purple-400 tracking-wider uppercase">{arr.name}</div>
          <div className="flex flex-wrap gap-1">
            <AnimatePresence>
            {arr.elements.map((el, i) => (
              <motion.div
                key={`${i}-${el}`}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-12 h-12 flex items-center justify-center bg-white dark:bg-gray-800 font-mono text-sm shadow-sm relative group border-2 border-indigo-100 dark:border-indigo-900/30 font-bold dark:text-gray-200"
              >
                {el.trim()}
                <span className="absolute -bottom-5 text-[10px] text-gray-400 font-mono">{i}</span>
              </motion.div>
            ))}
            </AnimatePresence>
          </div>
        </div>
      )) : (
        <div className="text-sm text-gray-400 italic">No structured data (arrays, dicts) detected.</div>
      )}
    </div>
  )
}

export default DSVisualizer

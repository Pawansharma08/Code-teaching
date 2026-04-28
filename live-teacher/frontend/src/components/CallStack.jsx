import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const CallStack = ({ stack }) => {
  if (!stack || stack.length === 0) {
    return <div className="text-sm text-gray-400 italic bg-gray-100 dark:bg-gray-800/50 p-4 rounded-lg">Empty stack</div>
  }

  return (
    <div className="flex flex-col gap-2">
      <AnimatePresence>
        {stack.map((funcName, idx) => (
          <motion.div
            key={`${idx}-${funcName}`}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9 }}
            transition={{ type: "spring", stiffness: 300, damping: 25 }}
            className={`glass-panel p-2 px-3 flex items-center shadow-sm rounded-lg border ${
              idx === stack.length - 1 
                ? 'border-blue-400 dark:border-blue-500 bg-blue-50/50 dark:bg-blue-900/20' 
                : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800'
            }`}
          >
            <span className="text-xs font-mono text-gray-400 w-6">#{idx}</span>
            <span className="font-mono text-sm flex-1 font-medium dark:text-gray-200 text-blue-600 dark:text-blue-400">{funcName}()</span>
            {idx === stack.length - 1 && (
              <span className="w-2 h-2 rounded-full bg-blue-500 animate-pulse"></span>
            )}
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  )
}

export default CallStack

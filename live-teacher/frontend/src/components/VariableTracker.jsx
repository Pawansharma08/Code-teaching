import React, { useRef, useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const VariableBox = ({ name, value }) => {
  const [isChanging, setIsChanging] = useState(false)
  const prevValueRef = useRef(value)

  useEffect(() => {
    if (prevValueRef.current !== value) {
      setIsChanging(true)
      const timer = setTimeout(() => setIsChanging(false), 500)
      prevValueRef.current = value
      return () => clearTimeout(timer)
    }
  }, [value])

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      className={`glass-panel p-3 flex flex-col overflow-hidden relative shadow-sm rounded-lg border bg-white dark:bg-gray-800 ${
        isChanging ? 'border-green-500 dark:border-green-400 ring-2 ring-green-500/20' : 'border-gray-200 dark:border-gray-700'
      }`}
    >
      {isChanging && (
        <motion.div 
          initial={{ opacity: 0.5, scale: 0.8 }}
          animate={{ opacity: 0, scale: 1.2 }}
          transition={{ duration: 0.5 }}
          className="absolute inset-0 bg-green-400/20 pointer-events-none rounded-lg"
        />
      )}
      <span className="text-xs font-mono text-purple-500 font-bold mb-1">{name}</span>
      <span className="font-mono text-sm dark:text-gray-200 truncate" title={value}>{value}</span>
    </motion.div>
  )
}

const VariableTracker = ({ variables }) => {
  if (!variables || Object.keys(variables).length === 0) {
    return <div className="text-sm text-gray-400 italic bg-gray-100 dark:bg-gray-800/50 p-4 rounded-lg">No local variables</div>
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
      <AnimatePresence>
        {Object.entries(variables).map(([name, value]) => (
           !name.startsWith('__') && <VariableBox key={name} name={name} value={value} />
        ))}
      </AnimatePresence>
    </div>
  )
}

export default VariableTracker

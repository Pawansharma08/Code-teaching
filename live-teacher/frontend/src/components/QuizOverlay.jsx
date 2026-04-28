import React, { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { useAppStore } from '../store/useAppStore'
import { ChevronRight } from 'lucide-react'

const QuizOverlay = ({ question }) => {
  const [selected, setSelected] = useState(null)
  const { setQuizAnswered, setIsPaused } = useAppStore()

  useEffect(() => {
    setSelected(null)
  }, [question])

  const handleSubmit = () => {
    setQuizAnswered(true)
    setIsPaused(false)
  }
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700"
    >
      <h4 className="font-bold text-xs uppercase tracking-widest mb-2 text-purple-600 dark:text-purple-400">Quick Question</h4>
      <p className="text-sm dark:text-gray-200 mb-4 font-medium leading-relaxed">{question}</p>
      
      <button
        onClick={handleSubmit}
        className="w-full flex items-center justify-center bg-purple-600 hover:bg-purple-700 text-white p-2.5 rounded-lg text-sm font-bold tracking-wide transition-colors shadow-sm"
      >
        I understand <ChevronRight size={16} className="ml-1" />
      </button>
    </motion.div>
  )
}

export default QuizOverlay

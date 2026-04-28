import React, { useState, useEffect } from 'react'
import { useAppStore } from '../store/useAppStore'
import { motion } from 'framer-motion'
import axios from 'axios'
import VariableTracker from './VariableTracker'
import CallStack from './CallStack'
import DSVisualizer from './DSVisualizer'
import AITeacherPanel from './AITeacherPanel'

const AnimationPanel = () => {
  const { 
    code,
    mode,
    steps, 
    currentStepIndex, 
    isRunning, 
    explanations, 
    addExplanation 
  } = useAppStore()
  
  const [isExplaining, setIsExplaining] = useState(false)
  const step = steps[currentStepIndex]
  
  useEffect(() => {
    if (!step || explanations[currentStepIndex]) return;

    const fetchExplanation = async () => {
      setIsExplaining(true)
      try {
        const response = await axios.post("http://localhost:8000/explain", {
          step: step,
          code: code,
          mode: mode
        });
        addExplanation(currentStepIndex, response.data.explanation);
      } catch (error) {
        console.error("Failed to fetch AI explanation:", error);
      } finally {
        setIsExplaining(false)
      }
    }

    fetchExplanation()
  }, [currentStepIndex, step, code, mode, explanations, addExplanation])

  if (!isRunning && steps.length === 0) {
    return (
      <div className="h-full flex items-center justify-center bg-gray-50/50 dark:bg-[#1e1e1e]/50">
        <div className="text-center p-8 text-gray-500 dark:text-gray-400">
          <div className="text-6xl mb-6">🚀</div>
          <h2 className="text-xl font-medium mb-2 text-gray-700 dark:text-gray-200">Ready to run</h2>
          <p className="text-sm">Click the Run button to see step-by-step execution and AI explanations.</p>
        </div>
      </div>
    )
  }

  return (
    <div className="h-full flex flex-col bg-gray-50/50 dark:bg-[#1e1e1e]/50 p-6 overflow-y-auto custom-scrollbar">
      {/* Step Progress & Status */}
      <div className="mb-6 flex justify-between items-center glass-panel p-4 rounded-xl shadow-sm border border-gray-200 dark:border-gray-800 bg-white/50 dark:bg-gray-900/50">
        <div>
          <span className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-1 block">Step Progress</span>
          <div className="font-mono text-2xl font-bold dark:text-gray-200 flex items-baseline gap-1">
            {currentStepIndex + 1} <span className="text-gray-400 text-sm">/ {steps.length || '?'}</span>
          </div>
        </div>
        
        {step && (
          <div className="flex flex-col items-end">
            <span className="text-[10px] uppercase font-black tracking-widest text-gray-400 mb-1 block">Event Type</span>
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider
              ${step.event_type === 'call' ? 'bg-blue-100 text-blue-700 dark:bg-blue-900/40 dark:text-blue-300 border border-blue-200 dark:border-blue-800' : 
                step.event_type === 'return' ? 'bg-green-100 text-green-700 dark:bg-green-900/40 dark:text-green-300 border border-green-200 dark:border-green-800' : 
                step.event_type === 'exception' ? 'bg-red-100 text-red-700 dark:bg-red-900/40 dark:text-red-300 border border-red-200 dark:border-red-800' :
                'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300 border border-gray-200 dark:border-gray-700'}`}>
              {step.event_type}
            </span>
          </div>
        )}
      </div>

      <div className="flex flex-col gap-6 flex-1">
        {step && (
          <>
            <div>
              <h3 className="text-[10px] font-black tracking-widest text-gray-400 mb-3 uppercase flex items-center gap-2">
                <span className="w-1 h-1 rounded-full bg-indigo-500"></span>
                Memory State
              </h3>
              <VariableTracker variables={step.local_vars} />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <h3 className="text-[10px] font-black tracking-widest text-gray-400 mb-3 uppercase flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-blue-500"></span>
                    Call Stack
                  </h3>
                  <CallStack stack={step.call_stack} />
                </div>
                
                <div>
                  <h3 className="text-[10px] font-black tracking-widest text-gray-400 mb-3 uppercase flex items-center gap-2">
                    <span className="w-1 h-1 rounded-full bg-emerald-500"></span>
                    Data Structures
                  </h3>
                  <DSVisualizer />
                </div>
            </div>

            <AITeacherPanel 
              explanation={explanations[currentStepIndex]} 
              isLoading={isExplaining}
              stepIndex={currentStepIndex}
            />
          </>
        )}
      </div>
    </div>
  )
}

export default AnimationPanel


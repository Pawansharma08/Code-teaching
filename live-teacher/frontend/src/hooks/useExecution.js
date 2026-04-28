import { useEffect } from 'react'
import { useAppStore } from '../store/useAppStore'
import axios from 'axios'
import { useMutation } from '@tanstack/react-query'

export const useExecution = () => {
  const { 
    steps, currentStepIndex, isRunning, isPaused, mode, code,
    setCurrentStepIndex, setIsRunning, setIsPaused, addExplanation, 
    appendConsoleOutput, explanations, setQuizAnswered, quizAnswered
  } = useAppStore()

  const explainMutation = useMutation({
    mutationFn: async ({ step, code, mode }) => {
      const res = await axios.post('http://localhost:8000/explain', { step, code, mode })
      return res.data
    },
    onSuccess: (data, { step }) => {
      addExplanation(step.step_index, data)
    }
  })

  useEffect(() => {
    if (isRunning && !isPaused && currentStepIndex < steps.length) {
      let delay = mode === 'beginner' ? 800 : mode === 'fast' ? 100 : 800
      
      const currentStep = steps[currentStepIndex]
      
      if (mode === 'interview' && !quizAnswered && explanations[currentStepIndex]?.quiz_question) {
        setIsPaused(true)
        return
      }

      const timer = setTimeout(() => {
        if (currentStep && currentStep.stdout_delta) {
          appendConsoleOutput(currentStep.stdout_delta)
        }
        
        const nextIndex = currentStepIndex + 1
        
        if (nextIndex < steps.length) {
          setCurrentStepIndex(nextIndex)
          setQuizAnswered(false)
          if (!explanations[nextIndex]) {
            explainMutation.mutate({ step: steps[nextIndex], code, mode })
          }
        } else {
           setIsRunning(false)
        }
      }, delay)

      return () => clearTimeout(timer)
    } else if (isRunning && currentStepIndex >= steps.length && steps.length > 0) {
      setIsRunning(false)
    }
  }, [isRunning, isPaused, currentStepIndex, steps, mode, quizAnswered, explanations])

  const stepForward = () => {
    if (currentStepIndex < steps.length - 1) {
      const currentStep = steps[currentStepIndex]
      if (currentStep.stdout_delta) {
        appendConsoleOutput(currentStep.stdout_delta)
      }
      const nextIndex = currentStepIndex + 1
      setCurrentStepIndex(nextIndex)
      setQuizAnswered(false)
      if (!explanations[nextIndex]) {
        explainMutation.mutate({ step: steps[nextIndex], code, mode })
      }
    }
  }

  const stepBackward = () => {
    if (currentStepIndex > 0) {
      setCurrentStepIndex(currentStepIndex - 1)
      setQuizAnswered(false)
    }
  }

  // Pre-fetch first step explanation when started
  useEffect(() => {
    if (isRunning && currentStepIndex === 0 && steps.length > 0 && !explanations[0]) {
      explainMutation.mutate({ step: steps[0], code, mode })
    }
  }, [isRunning, steps])

  return { stepForward, stepBackward }
}

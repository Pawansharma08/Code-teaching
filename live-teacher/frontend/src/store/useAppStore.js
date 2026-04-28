import { create } from 'zustand'

export const useAppStore = create((set) => ({
  code: `x = 0
for i in range(5):
    x += i
    print(f"Step {i}: x = {x}")
print(f"Final: {x}")`,
  language: 'python',
  steps: [],
  currentStepIndex: 0,
  isRunning: false,
  isPaused: false,
  mode: 'beginner',
  explanations: {},
  theme: 'dark',
  consoleOutput: [],
  error: null,
  isWsConnected: false,
  quizAnswered: false,

  setCode: (code) => set({ code }),
  setLanguage: (language) => set({ language }),
  setSteps: (steps) => set({ steps }),
  addStep: (step) => set((state) => ({ steps: [...state.steps, step] })),
  setCurrentStepIndex: (index) => set({ currentStepIndex: index }),
  setIsRunning: (isRunning) => set({ isRunning }),
  setIsPaused: (isPaused) => set({ isPaused }),
  setMode: (mode) => set({ mode }),
  addExplanation: (index, explanation) => set((state) => ({
    explanations: { ...state.explanations, [index]: explanation }
  })),
  setTheme: (theme) => {
    if (theme === 'dark') document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
    set({ theme });
  },
  appendConsoleOutput: (text) => set((state) => ({
    consoleOutput: [...state.consoleOutput, text]
  })),
  clearConsole: () => set({ consoleOutput: [] }),
  setError: (error) => set({ error }),
  setIsWsConnected: (isWsConnected) => set({ isWsConnected }),
  setQuizAnswered: (quizAnswered) => set({ quizAnswered }),
  reset: () => set({
    steps: [],
    currentStepIndex: 0,
    isRunning: false,
    isPaused: false,
    explanations: {},
    consoleOutput: [],
    error: null,
    quizAnswered: false,
  })
}))

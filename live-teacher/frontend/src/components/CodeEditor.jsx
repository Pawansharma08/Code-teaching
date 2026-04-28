import React, { useRef, useEffect } from 'react'
import Editor, { useMonaco } from '@monaco-editor/react'
import { useAppStore } from '../store/useAppStore'

const CodeEditor = () => {
  const { code, setCode, language, theme, steps, currentStepIndex, isRunning } = useAppStore()
  const editorRef = useRef(null)
  const decorationsRef = useRef([])
  const monaco = useMonaco()

  const handleEditorDidMount = (editor) => {
    editorRef.current = editor
  }

  useEffect(() => {
    if (!editorRef.current || !monaco) return

    const currentStep = steps[currentStepIndex]
    
    if (isRunning && currentStep) {
      decorationsRef.current = editorRef.current.deltaDecorations(
        decorationsRef.current,
        [
          {
            range: new monaco.Range(currentStep.line_number, 1, currentStep.line_number, 1),
            options: {
              isWholeLine: true,
              className: 'bg-yellow-100 dark:bg-yellow-900/30'
            }
          }
        ]
      )
      editorRef.current.revealLineInCenter(currentStep.line_number)
    } else if (!isRunning) {
      decorationsRef.current = editorRef.current.deltaDecorations(decorationsRef.current, [])
    }
  }, [currentStepIndex, isRunning, steps, monaco])

  return (
    <div className="h-full w-full border-r border-gray-200 dark:border-gray-800 relative shadow-inner">
      <Editor
        height="100%"
        language={language}
        value={code}
        theme={theme === 'dark' ? 'vs-dark' : 'light'}
        onChange={(value) => setCode(value)}
        onMount={handleEditorDidMount}
        options={{
          minimap: { enabled: false },
          fontSize: 14,
          fontFamily: "'JetBrains Mono', 'Fira Code', monospace",
          lineHeight: 24,
          padding: { top: 20 },
          scrollBeyondLastLine: false,
          readOnly: isRunning,
          wordWrap: "on"
        }}
      />
    </div>
  )
}

export default CodeEditor

import { useEffect, useRef } from 'react'
import { useAppStore } from '../store/useAppStore'

export const useWebSocket = () => {
  const ws = useRef(null)
  const { setIsWsConnected, addStep, setIsRunning, setError } = useAppStore()

  useEffect(() => {
    const connect = () => {
      ws.current = new WebSocket('ws://localhost:8000/ws/execute')

      ws.current.onopen = () => {
        setIsWsConnected(true)
      }

      ws.current.onmessage = (event) => {
        const data = JSON.parse(event.data)
        
        if (data.type === 'init') {
          if (data.error) {
            setError(data.error)
            setIsRunning(false)
          }
        } else if (data.type === 'step') {
          addStep(data.step)
        } else if (data.type === 'complete') {
          // Execution tracing complete
        } else if (data.type === 'error') {
          setError(data.message)
          setIsRunning(false)
        }
      }

      ws.current.onclose = () => {
        setIsWsConnected(false)
        setTimeout(connect, 3000)
      }
    }

    connect()

    return () => {
      if (ws.current) {
        ws.current.close()
      }
    }
  }, [])

  const executeCode = (code, language) => {
    if (ws.current && ws.current.readyState === WebSocket.OPEN) {
      ws.current.send(JSON.stringify({
        command: 'execute',
        code,
        language
      }))
    }
  }

  return { executeCode }
}

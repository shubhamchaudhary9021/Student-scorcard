import { useState, useCallback } from 'react'

/**
 * useToast — lightweight toast notification system.
 *
 * Returns:
 *   toasts  — array of active toast objects
 *   push()  — push(message, type, icon)
 *             type: 'success' | 'error' | 'info'
 */
export default function useToast() {
  const [toasts, setToasts] = useState([])

  const push = useCallback((msg, type = 'info', icon = 'ℹ️') => {
    const id = Date.now() + Math.random()
    setToasts((prev) => [...prev, { id, msg, type, icon }])
    setTimeout(
      () => setToasts((prev) => prev.filter((t) => t.id !== id)),
      3200
    )
  }, [])

  return { toasts, push }
}

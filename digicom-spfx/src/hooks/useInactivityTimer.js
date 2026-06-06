import { useEffect, useRef } from 'react'

export default function useInactivityTimer(minutes, onTimeout) {
  const timer = useRef(null)

  useEffect(() => {
    const reset = () => {
      clearTimeout(timer.current)
      timer.current = setTimeout(onTimeout, minutes * 60 * 1000)
    }
    const events = ['mousemove', 'keydown', 'mousedown', 'touchstart', 'scroll']
    events.forEach(e => window.addEventListener(e, reset))
    reset()
    return () => {
      clearTimeout(timer.current)
      events.forEach(e => window.removeEventListener(e, reset))
    }
  }, [minutes, onTimeout])
}
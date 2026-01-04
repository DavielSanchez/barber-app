import React, { useEffect } from 'react'
import { COLORS, TYPOGRAPHY, SPACING, RADIUS } from '../../styles/tokens'

const Toast = ({ message, type = 'info', duration = 3000, onClose }) => {
  useEffect(() => {
    if (!message) return
    const t = setTimeout(() => { onClose && onClose() }, duration)
    return () => clearTimeout(t)
  }, [message, duration, onClose])

  if (!message) return null
  const bg = type === 'success' ? COLORS.success : type === 'error' ? COLORS.error : COLORS.surface
  return (
    <div style={{
      position: 'fixed',
      left: '50%',
      bottom: 24,
      transform: 'translateX(-50%)',
      background: bg,
      color: COLORS.text,
      padding: `${SPACING.sm}px ${SPACING.md}px`,
      borderRadius: RADIUS.sm,
      fontFamily: TYPOGRAPHY.fontFamily,
      zIndex: 1100
    }}>
      {message}
    </div>
  )
}

export default Toast

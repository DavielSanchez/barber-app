import React from 'react'
import { COLORS, SPACING, TYPOGRAPHY } from '../../styles/tokens'

const STATUS_MAP = {
  pending: COLORS.warning,
  confirmed: COLORS.primary,
  completed: COLORS.success,
  cancelled: COLORS.error
}

const Badge = ({ status, children, style }) => {
  const bg = STATUS_MAP[status] || COLORS.textSecondary
  return (
    <span style={{
      display: 'inline-block',
      padding: `${SPACING.xs}px ${SPACING.sm}px`,
      borderRadius: 999,
      background: bg,
      color: '#fff',
      fontSize: '12px',
      fontFamily: TYPOGRAPHY.fontFamily,
      ...style
    }}>
      {children || status}
    </span>
  )
}

export default Badge

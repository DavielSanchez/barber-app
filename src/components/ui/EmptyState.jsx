import React from 'react'
import { COLORS, TYPOGRAPHY, SPACING } from '../../styles/tokens'
import Button from './Button'

const EmptyState = ({ icon = '💈', title = 'No hay resultados', subtitle = '', action }) => (
  <div style={{ textAlign: 'center', color: COLORS.text, padding: SPACING.lg, fontFamily: TYPOGRAPHY.fontFamily }}>
    <div style={{ fontSize: 48, marginBottom: SPACING.md }}>{icon}</div>
    <div style={{ fontSize: TYPOGRAPHY.h2, marginBottom: SPACING.sm }}>{title}</div>
    {subtitle && <div style={{ color: COLORS.textSecondary, marginBottom: SPACING.md }}>{subtitle}</div>}
    {action && <div>{action}</div>}
  </div>
)

export default EmptyState

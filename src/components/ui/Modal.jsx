import React from 'react'
import { SPACING, TYPOGRAPHY } from '../../styles/tokens'
import Card from './Card'
import Button from './Button'

const Modal = ({ title, visible, onClose, children, actions }) => {
  if (!visible) return null
  return (
    <div style={{ position: 'fixed', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center', background: 'rgba(0,0,0,0.6)', zIndex: 1000 }}>
      <div style={{ width: '90%', maxWidth: 520 }}>
        <Card style={{ padding: SPACING.lg }}>
          {title && <div style={{ fontSize: TYPOGRAPHY.h2, marginBottom: SPACING.md }}>{title}</div>}
          <div>{children}</div>
          <div style={{ display: 'flex', gap: SPACING.sm, marginTop: SPACING.md, justifyContent: 'flex-end' }}>
            {actions || <Button label='Cerrar' onClick={onClose} variant='secondary' />}
          </div>
        </Card>
      </div>
    </div>
  )
}

export default Modal

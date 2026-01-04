import React from 'react'
import { COLORS } from '../../styles/tokens'

const Loader = ({ size = 36 }) => (
  <div style={{ display: 'inline-block', width: size, height: size }}>
    <svg viewBox='0 0 50 50' style={{ width: '100%', height: '100%' }}>
      <circle cx='25' cy='25' r='20' fill='none' stroke={COLORS.primary} strokeWidth='4' strokeLinecap='round' strokeDasharray='90' strokeDashoffset='0'>
        <animateTransform attributeName='transform' type='rotate' from='0 25 25' to='360 25 25' dur='1s' repeatCount='indefinite' />
      </circle>
    </svg>
  </div>
)

export default Loader

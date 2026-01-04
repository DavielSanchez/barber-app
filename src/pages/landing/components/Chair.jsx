import React, { useRef } from 'react'
import { useGLTF } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
// 1. Importamos el modelo directamente desde la carpeta actual
import modelPath from './barber_chair.glb'

export function Chair(props) {
  // 2. Usamos la variable importada en lugar de un string
  const { scene } = useGLTF(modelPath)
  const group = useRef()

  useFrame((state) => {
    const t = state.clock.getElapsedTime()
    if (group.current) {
      group.current.rotation.y = Math.sin(t / 4) * 0.2
    }
  })

  return (
    <primitive 
      ref={group}
      object={scene} 
      scale={1.8} 
      position={[0, -1, 0]} 
      {...props} 
    />
  )
}

// 3. Pre-cargamos usando la misma variable
useGLTF.preload(modelPath)
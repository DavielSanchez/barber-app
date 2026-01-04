import React, { Suspense } from 'react'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, ContactShadows, Environment, Center } from '@react-three/drei'
import { Chair } from './Chair'

const Scene3D = () => {
  return (
    <div className="absolute inset-0 z-50 bg-[#0A0A0A]/50 w-full h-full"> 
      {/* NOTA: He puesto z-50 y bg-opacity-50 para que la escena 
         flote encima de todo y veas si la silla está ahí.
      */}
      <Canvas camera={{ position: [0, 2, 10], fov: 50 }}>
        <ambientLight intensity={2} /> {/* Luz ambiental fuerte */}
        <pointLight position={[10, 10, 10]} intensity={5} />
        
        <Suspense fallback={<mesh><boxGeometry args={[2, 2, 2]} /><meshStandardMaterial color="red" /></mesh>}>
          <Center>
            <Chair />
          </Center>
        </Suspense>

        <OrbitControls />
        <gridHelper args={[20, 20]} /> {/* Esto dibujará una rejilla en el suelo */}
      </Canvas>
    </div>
  )
}

export default Scene3D
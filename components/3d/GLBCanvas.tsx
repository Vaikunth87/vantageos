'use client'

import { Canvas, useThree } from '@react-three/fiber'
import { OrbitControls, useGLTF, Environment } from '@react-three/drei'
import { Suspense, useEffect, useRef } from 'react'
import * as THREE from 'three'
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib'

// Model native size is ~0.95 world units; auto-fits to 20 units after two rAFs
function GLBModel() {
  const { scene } = useGLTF('/models/kg360.glb')
  const groupRef = useRef<THREE.Group>(null)
  const { camera, controls } = useThree()

  useEffect(() => {
    const group = groupRef.current
    if (!group) return

    let raf1: number, raf2: number
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        group.updateWorldMatrix(true, true)

        // Accumulate bounds from mesh geometry bounding boxes
        const box = new THREE.Box3()
        group.traverse((child) => {
          const mesh = child as THREE.Mesh
          if (mesh.isMesh && mesh.geometry) {
            mesh.geometry.computeBoundingBox()
            const gb = mesh.geometry.boundingBox
            if (gb) box.union(gb.clone().applyMatrix4(mesh.matrixWorld))
          }
        })

        if (box.isEmpty()) return

        const size = box.getSize(new THREE.Vector3())
        const center = box.getCenter(new THREE.Vector3())
        const maxDim = Math.max(size.x, size.y, size.z)
        if (maxDim === 0) return

        // Scale model to fit 20 units
        const scale = 20 / maxDim
        group.scale.setScalar(scale)
        group.position.set(-center.x * scale, -center.y * scale, -center.z * scale)

        // Reposition camera AND update OrbitControls internal state
        const dist = 20 * 1.8
        const newPos = new THREE.Vector3(dist, dist * 0.65, dist)

        camera.position.copy(newPos)
        camera.lookAt(0, 0, 0)
        camera.updateProjectionMatrix()

        // Update OrbitControls so it respects the new camera position
        const orbit = controls as OrbitControlsImpl | null
        if (orbit && typeof orbit.update === 'function') {
          orbit.object.position.copy(newPos)
          orbit.target.set(0, 0, 0)
          orbit.update()
        }
      })
    })
    return () => {
      cancelAnimationFrame(raf1)
      cancelAnimationFrame(raf2)
    }
  }, [scene, camera, controls])

  return (
    <group ref={groupRef}>
      <primitive object={scene.clone()} />
    </group>
  )
}

function LoadingMesh() {
  return (
    <mesh>
      <boxGeometry args={[1, 1, 1]} />
      <meshStandardMaterial color="#0099A8" wireframe />
    </mesh>
  )
}

export default function GLBCanvas() {
  return (
    <Canvas
      camera={{ position: [60, 40, 60], fov: 50, near: 0.01, far: 10000 }}
      shadows
      style={{ background: '#F0F4F8' }}
    >
      <ambientLight intensity={1.5} />
      <directionalLight position={[20, 35, 20]} intensity={2.0} castShadow />
      <directionalLight position={[-10, 15, -10]} intensity={0.8} />

      <Suspense fallback={<LoadingMesh />}>
        <GLBModel />
        <Environment preset="city" />
      </Suspense>

      <OrbitControls
        makeDefault
        enablePan
        enableZoom
        enableRotate
        minDistance={0.5}
        maxDistance={500}
        zoomSpeed={1.2}
        rotateSpeed={0.8}
        panSpeed={0.8}
      />
    </Canvas>
  )
}

useGLTF.preload('/models/kg360.glb')

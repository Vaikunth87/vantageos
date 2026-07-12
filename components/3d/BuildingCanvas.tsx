'use client'

import { Canvas } from '@react-three/fiber'
import { OrbitControls, Html, Environment } from '@react-three/drei'
import { useRef } from 'react'
import * as THREE from 'three'

interface Props {
  selectedFloor: string
  showCameras: boolean
  showHeatmap: boolean
  showAlerts: boolean
}

const FLOORS_DATA = [
  { name: 'Ground', y: 0,   label: 'G',  color: '#CBD5E1', people: 58, cameras: 4 },
  { name: 'Floor 1', y: 3.5, label: 'F1', color: '#B8C4D0', people: 0,  cameras: 2 },
  { name: 'Floor 2', y: 7,  label: 'F2', color: '#CBD5E1', people: 47, cameras: 2 },
  { name: 'Floor 3', y: 10.5, label: 'F3', color: '#B8C4D0', people: 65, cameras: 3 },
  { name: 'Floor 4', y: 14, label: 'F4', color: '#CBD5E1', people: 18, cameras: 1 },
]

const CAMERA_POSITIONS: { x: number; y: number; z: number; name: string; status: string }[] = [
  { x: -4, y: 0.8, z: 3, name: 'CAM-01 Main Lobby', status: 'online' },
  { x: -1, y: 0.8, z: 1, name: 'CAM-02 Lift Lobby', status: 'online' },
  { x: 3,  y: 0.8, z: -3, name: 'CAM-05 Lobby Exit', status: 'online' },
  { x: 0,  y: 7.8, z: 3, name: 'CAM-06 Floor 2', status: 'online' },
  { x: -3, y: 14.8, z: -2, name: 'CAM-08 Stairwell B', status: 'offline' },
]

function Floor({ data, isSelected, showAll }: { data: typeof FLOORS_DATA[0]; isSelected: boolean; showAll: boolean }) {
  const opacity = showAll ? 1 : isSelected ? 1 : 0.08
  const floorColor = data.people > 50 ? '#F85149' : data.people > 30 ? '#D29922' : '#00C8C8'

  return (
    <group position={[0, data.y, 0]}>
      {/* Floor slab */}
      <mesh receiveShadow>
        <boxGeometry args={[16, 0.3, 12]} />
        <meshStandardMaterial color={data.color} transparent opacity={opacity} metalness={0.1} roughness={0.8} />
      </mesh>

      {/* Walls */}
      {showAll || isSelected ? (
        <>
          <mesh position={[0, 1.5, -6]}>
            <boxGeometry args={[16, 3, 0.15]} />
            <meshStandardMaterial color="#94A3B8" transparent opacity={opacity * 0.4} />
          </mesh>
          <mesh position={[-8, 1.5, 0]}>
            <boxGeometry args={[0.15, 3, 12]} />
            <meshStandardMaterial color="#94A3B8" transparent opacity={opacity * 0.4} />
          </mesh>
        </>
      ) : null}

      {/* Floor label */}
      {opacity > 0.3 && (
        <Html position={[-9, 0.5, 0]} center>
          <div className="text-[10px] font-bold text-[#8B949E] bg-[#0D1117]/80 px-1.5 py-0.5 rounded whitespace-nowrap">
            {data.label} · {data.people}p
          </div>
        </Html>
      )}

      {/* Occupancy heatmap plane */}
      {data.people > 0 && (showAll || isSelected) && (
        <mesh position={[0, 0.2, 0]} rotation={[-Math.PI / 2, 0, 0]}>
          <planeGeometry args={[14, 10]} />
          <meshStandardMaterial color={floorColor} transparent opacity={opacity * 0.12} />
        </mesh>
      )}
    </group>
  )
}

function CameraMarker({ pos, showCameras }: { pos: typeof CAMERA_POSITIONS[0]; showCameras: boolean }) {
  if (!showCameras) return null
  const color = pos.status === 'online' ? '#3FB950' : '#F85149'
  return (
    <group position={[pos.x, pos.y, pos.z]}>
      <mesh>
        <sphereGeometry args={[0.2, 8, 8]} />
        <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.5} />
      </mesh>
      <Html center>
        <div className="text-[9px] bg-[#0D1117]/90 text-white px-1.5 py-0.5 rounded mt-1 whitespace-nowrap border border-[#30363D]">
          {pos.name.split(' ').slice(0, 2).join(' ')}
        </div>
      </Html>
    </group>
  )
}

export default function BuildingCanvas({ selectedFloor, showCameras, showAlerts }: Props) {
  const showAll = selectedFloor === 'All'
  const selectedIndex = FLOORS_DATA.findIndex(f => f.name === selectedFloor)

  return (
    <Canvas
      camera={{ position: [25, 20, 25], fov: 45 }}
      shadows
      style={{ background: '#F0F4F8' }}
    >
      <ambientLight intensity={0.8} />
      <directionalLight position={[10, 20, 10]} intensity={1.2} castShadow />
      <pointLight position={[-10, 15, -10]} intensity={0.4} color="#0099A8" />

      {/* Building floors */}
      {FLOORS_DATA.map((f, i) => (
        <Floor
          key={f.name}
          data={f}
          isSelected={selectedIndex === i}
          showAll={showAll}
        />
      ))}

      {/* Camera markers */}
      {CAMERA_POSITIONS.map(pos => (
        <CameraMarker key={pos.name} pos={pos} showCameras={showCameras} />
      ))}

      {/* Alert pulse (offline camera) */}
      {showAlerts && (
        <mesh position={[-3, 14.8, -2]}>
          <sphereGeometry args={[0.5, 16, 16]} />
          <meshStandardMaterial color="#F85149" emissive="#F85149" emissiveIntensity={1} transparent opacity={0.3} />
        </mesh>
      )}

      {/* Grid */}
      <gridHelper args={[60, 40, '#CBD5E1', '#E2E8F0']} position={[0, -0.15, 0]} />

      <OrbitControls
        enablePan
        enableZoom
        enableRotate
        minDistance={10}
        maxDistance={80}
        target={[0, 7, 0]}
      />
    </Canvas>
  )
}

import React, { useRef, useState } from 'react'
import { Canvas, useFrame } from '@react-three/fiber'
import { 
  OrbitControls, 
  Environment, 
  ContactShadows,
  PresentationControls
} from '@react-three/drei'
import * as THREE from 'three'

function CanModel() {
  const groupRef = useRef<THREE.Group>(null)
  const [hovered, setHovered] = useState(false)

  useFrame((state) => {
    if (!groupRef.current) return
    groupRef.current.position.y =
      Math.sin(state.clock.elapsedTime * 0.8) * 0.12
  })

  return (
    <group
      ref={groupRef}
      onPointerOver={(e) => {
        e.stopPropagation()
        setHovered(true)
      }}
      onPointerOut={() => setHovered(false)}
    >
      {/* Main Body */}
      <mesh castShadow>
        <cylinderGeometry args={[0.65, 0.65, 2.4, 128, 1, false]} />
        <meshStandardMaterial
          color={hovered ? "#00DDFF" : "#00BFFF"}
          metalness={0.95}
          roughness={0.05}
          envMapIntensity={3}
        />
      </mesh>

      {/* Top Cap */}
      <mesh position={[0, 1.25, 0]}>
        <cylinderGeometry args={[0.48, 0.65, 0.15, 128]} />
        <meshStandardMaterial
          color="#999999" metalness={1} roughness={0.08}
          envMapIntensity={2}
        />
      </mesh>

      {/* Pull Tab */}
      <mesh position={[0.2, 1.35, 0]}>
        <torusGeometry args={[0.12, 0.03, 16, 32, Math.PI]} />
        <meshStandardMaterial
          color="#CCCCCC" metalness={1} roughness={0.1}
        />
      </mesh>

      {/* Bottom Cap */}
      <mesh position={[0, -1.25, 0]}>
        <cylinderGeometry args={[0.62, 0.58, 0.12, 128]} />
        <meshStandardMaterial
          color="#888888" metalness={1} roughness={0.1}
        />
      </mesh>

      {/* Neon Green Stripe */}
      <mesh position={[0, -0.2, 0]}>
        <cylinderGeometry args={[0.652, 0.652, 0.35, 128]} />
        <meshStandardMaterial
          color="#39FF14" emissive="#39FF14"
          emissiveIntensity={hovered ? 4 : 2.5}
          metalness={0.3} roughness={0.2}
          toneMapped={false}
        />
      </mesh>

      {/* Neon Cyan Stripe */}
      <mesh position={[0, 0.4, 0]}>
        <cylinderGeometry args={[0.652, 0.652, 0.1, 128]} />
        <meshStandardMaterial
          color="#00BFFF" emissive="#00BFFF"
          emissiveIntensity={hovered ? 4 : 2}
          toneMapped={false}
        />
      </mesh>

      {/* Neon Pink Stripe */}
      <mesh position={[0, -0.6, 0]}>
        <cylinderGeometry args={[0.652, 0.652, 0.06, 128]} />
        <meshStandardMaterial
          color="#FF1493" emissive="#FF1493"
          emissiveIntensity={hovered ? 3 : 1.5}
          toneMapped={false}
        />
      </mesh>

      {/* Label Band */}
      <mesh position={[0, 0.1, 0]}>
        <cylinderGeometry args={[0.653, 0.653, 1.2, 128]} />
        <meshStandardMaterial
          color="#001428" metalness={0.4}
          roughness={0.6} transparent opacity={0.85}
        />
      </mesh>
    </group>
  )
}

class ErrorBoundary extends React.Component<{children: React.ReactNode}, {hasError: boolean}> {
  constructor(props: {children: React.ReactNode}) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    if (this.state.hasError) {
      return (
        <img 
          src="https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=600"
          alt="NEOZ Energy Can Fallback"
          style={{ width: '100%', height: 'auto', objectFit: 'contain' }} 
        />
      );
    }
    return this.props.children;
  }
}

export default function EnergyCanCanvas() {
  return (
    <div
      style={{
        width: '100%',
        height: '600px',
        cursor: 'grab',
        position: 'relative'
      }}
      onMouseDown={e => e.currentTarget.style.cursor='grabbing'}
      onMouseUp={e => e.currentTarget.style.cursor='grab'}
      onMouseLeave={e => e.currentTarget.style.cursor='grab'}
    >
      <ErrorBoundary>
        <Canvas
          camera={{ position: [0, 0, 5], fov: 40 }}
          gl={{
            alpha: true,
            antialias: true,
            toneMapping: THREE.ACESFilmicToneMapping,
            toneMappingExposure: 1.5
          }}
          style={{ background: 'transparent' }}
          shadows
        >
          <ambientLight intensity={0.4} />
          <spotLight position={[5, 8, 5]} intensity={3}
            color="#00BFFF" castShadow
            shadow-mapSize={[2048, 2048]}
          />
          <spotLight position={[-5, -2, 4]} intensity={2}
            color="#39FF14"
          />
          <pointLight position={[0, 0, 4]} intensity={1.5}
            color="#FF1493"
          />
          <pointLight position={[3, 2, -2]} intensity={1}
            color="#ffffff"
          />

          <PresentationControls
            global
            rotation={[0, 0, 0]}
            polar={[-Math.PI / 2, Math.PI / 2]}
            azimuth={[-Infinity, Infinity]}
            config={{ mass: 1, tension: 200, friction: 25 }}
            snap={false}
          >
            <CanModel />
          </PresentationControls>

          <OrbitControls
            enableZoom={true}
            enablePan={false}
            minDistance={3}
            maxDistance={8}
            enableDamping={true}
            dampingFactor={0.05}
            rotateSpeed={0.8}
            zoomSpeed={0.5}
          />

          <Environment preset="city" />
          <ContactShadows
            position={[0, -1.6, 0]}
            opacity={0.5}
            blur={3}
            far={4}
            color="#00BFFF"
          />
        </Canvas>
      </ErrorBoundary>

      {/* Glow under can */}
      <div style={{
        position: 'absolute',
        bottom: '80px',
        left: '50%',
        transform: 'translateX(-50%)',
        width: '220px',
        height: '40px',
        background: 'radial-gradient(ellipse, rgba(0,191,255,0.5) 0%, transparent 70%)',
        filter: 'blur(15px)',
        pointerEvents: 'none'
      }} />

      {/* Drag hint text */}
      <div style={{
        position: 'absolute',
        bottom: '20px',
        left: '50%',
        transform: 'translateX(-50%)',
        color: 'rgba(192,192,192,0.6)',
        fontSize: '11px',
        letterSpacing: '0.15em',
        fontFamily: 'Rajdhani, sans-serif',
        pointerEvents: 'none',
        whiteSpace: 'nowrap'
      }}>
        ↻ DRAG TO ROTATE  ·  SCROLL TO ZOOM
      </div>
    </div>
  )
}

import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Environment } from '@react-three/drei';
import { ThreeErrorBoundary } from '../ui/ErrorBoundary';
import * as THREE from 'three';

const CaffeineIcon = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => (ref.current!.rotation.y += delta));
  return (
    <Float speed={5} rotationIntensity={1} floatIntensity={2}>
      <mesh ref={ref}>
        <octahedronGeometry args={[1.5, 0]} />
        <meshStandardMaterial color="#00F0FF" wireframe />
        <meshStandardMaterial color="#00F0FF" transparent opacity={0.2} metalness={1} roughness={0} />
      </mesh>
    </Float>
  );
};

const VitaminIcon = () => {
  const ref = useRef<THREE.Group>(null);
  useFrame((state, delta) => {
    ref.current!.rotation.x += delta * 0.5;
    ref.current!.rotation.y += delta * 0.5;
  });
  return (
    <Float speed={4} rotationIntensity={2} floatIntensity={1}>
      <group ref={ref}>
        <mesh>
          <sphereGeometry args={[1, 32, 32]} />
          <meshStandardMaterial color="#39FF14" metalness={0.8} roughness={0.2} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[1.5, 0.05, 16, 100]} />
          <meshStandardMaterial color="#39FF14" emissive="#39FF14" emissiveIntensity={2} />
        </mesh>
      </group>
    </Float>
  );
};

const FocusIcon = () => {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => (ref.current!.rotation.z += delta * 0.8));
  return (
    <Float speed={6} rotationIntensity={0} floatIntensity={3}>
      <mesh ref={ref}>
        <torusKnotGeometry args={[1, 0.3, 100, 16]} />
        <meshStandardMaterial color="#8A2BE2" wireframe metalness={1} roughness={0.1} />
        <meshStandardMaterial color="#8A2BE2" transparent opacity={0.3} />
      </mesh>
    </Float>
  );
};

const ingredients = [
  {
    title: "NEURO-CAFFEINE",
    desc: "Sustained release energy without the crash. Engineered for extended focus.",
    color: "#00F0FF",
    Icon: CaffeineIcon
  },
  {
    title: "SYNTH-VITAMINS",
    desc: "Bio-available B-Complex matrix to optimize cellular energy production.",
    color: "#39FF14",
    Icon: VitaminIcon
  },
  {
    title: "NOOTROPIC BLEND",
    desc: "L-Theanine and Alpha-GPC for cognitive enhancement and flow state.",
    color: "#8A2BE2",
    Icon: FocusIcon
  }
];

export const Ingredients = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  return (
    <section id="ingredients" ref={containerRef} className="py-32 bg-light relative overflow-hidden">
      {/* Grid Pattern Background */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none" 
        style={{ 
          backgroundImage: 'linear-gradient(#00B4CC 1px, transparent 1px), linear-gradient(90deg, #00B4CC 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }}
      ></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-24">
          <motion.h2 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-4xl md:text-6xl font-orbitron font-black mb-4 uppercase text-dark"
          >
            Core <span className="text-transparent bg-clip-text bg-gradient-to-r from-prime to-accent">Components</span>
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-body font-inter max-w-2xl mx-auto text-lg"
          >
            Every compound carefully selected and dosed for optimal bio-compatibility and performance.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 lg:gap-8">
          {ingredients.map((ing, i) => (
            <motion.div 
              key={i}
              style={{ y: i % 2 === 0 ? y : useTransform(scrollYProgress, [0, 1], [-100, 100]) }}
              className="glass p-8 rounded-2xl border border-dark/10 relative group hover:border-prime/50 transition-all duration-500 overflow-hidden"
            >
              <div 
                className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-10 transition-opacity duration-500 blur-xl pointer-events-none"
                style={{ backgroundColor: ing.color }}
              ></div>
              
              <div className="h-48 w-full mb-8 relative pointer-events-none overflow-hidden">
                <ThreeErrorBoundary>
                  <Canvas camera={{ position: [0, 0, 5], fov: 45 }} className="w-full h-full pointer-events-none">
                    <ambientLight intensity={1} />
                    <pointLight position={[10, 10, 10]} intensity={1} color={ing.color} />
                    <pointLight position={[-10, -10, -10]} intensity={0.5} color="#ffffff" />
                    <ing.Icon />
                    <Environment preset="city" />
                  </Canvas>
                </ThreeErrorBoundary>
              </div>
              
              <h3 className="font-orbitron font-bold text-2xl mb-4" style={{ color: ing.color }}>
                {ing.title}
              </h3>
              <p className="text-body font-inter leading-relaxed relative z-10">
                {ing.desc}
              </p>
              
              <div className="mt-6 flex items-center justify-between relative z-10">
                <span className="font-bebas text-4xl text-dark/10 group-hover:text-dark/20 transition-colors tracking-widest">
                  0{i + 1}
                </span>
                <button 
                  className="w-10 h-10 rounded-full flex items-center justify-center border border-dark/20 group-hover:border-prime transition-colors cursor-pointer"
                  style={{ color: ing.color }}
                >
                  <span className="transform group-hover:translate-x-1 transition-transform">→</span>
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

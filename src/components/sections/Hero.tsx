import React, { useRef, Suspense } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import EnergyCanCanvas from '../3d/EnergyCan';
import { ThreeErrorBoundary } from '../ui/ErrorBoundary';

export const Hero = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 0.8]);

  return (
    <section 
      ref={containerRef} 
      id="home" 
      className="relative pt-32 pb-20 md:pt-40 md:pb-32 overflow-hidden bg-[#0a0a1a] max-w-[100vw] min-h-screen flex items-center"
      style={{
        backgroundImage: 'linear-gradient(rgba(0,191,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(0,191,255,0.05) 1px, transparent 1px)',
        backgroundSize: '50px 50px'
      }}
    >
      <div 
        className="absolute inset-0 pointer-events-none z-10 opacity-100"
        style={{
          background: 'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(0,0,0,0.03) 2px, rgba(0,0,0,0.03) 4px)'
        }}
      ></div>
      
      {/* Background Orbs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-prime/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-accent/20 rounded-full blur-[120px] mix-blend-screen pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-6 md:px-12 w-full grid grid-cols-1 lg:grid-cols-2 gap-12 items-center relative z-20">
        
        {/* Left Content */}
        <motion.div 
          style={{ y, opacity }}
          className="flex flex-col items-start pt-10 lg:pt-0 z-20"
        >
          <motion.div 
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="flex items-center gap-3 mb-6 bg-dark/50 border border-[#39FF14]/30 px-4 py-2 rounded-sm backdrop-blur-sm"
          >
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#39FF14] opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-[#39FF14] shadow-[0_0_10px_#39FF14]"></span>
            </span>
            <span className="font-heading font-semibold tracking-[0.2em] text-sm text-[#39FF14] uppercase">System Online</span>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2, ease: "easeOut" }}
            className="hero-heading leading-[1.1] mb-6"
            style={{ 
              textShadow: '0 10px 30px rgba(0,0,0,0.5)'
            }}
          >
            UNLEASH<br />THE CODE
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-[1.1rem] text-[#00BFFF] font-accent mb-10 max-w-xl leading-relaxed tracking-[0.03em] drop-shadow-[0_0_5px_rgba(0,191,255,0.5)]"
          >
            Upgrade your biological hardware. The ultimate performance protocol engineered for the digital frontier.
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row gap-5 w-full sm:w-auto"
          >
            <button 
              onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
              className="relative px-8 py-4 font-heading font-bold text-black text-lg uppercase tracking-[0.1em] hover:scale-105 transition-transform duration-300"
              style={{
                background: 'linear-gradient(135deg, #00BFFF, #0066FF)',
                boxShadow: '0 0 30px rgba(0,191,255,0.6)'
              }}
            >
              INITIALIZE SEQUENCE
            </button>
            <button 
              onClick={() => document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-8 py-[14px] bg-transparent border-2 border-[rgba(192,192,192,0.6)] text-[#C0C0C0] font-heading font-bold text-lg uppercase tracking-[0.1em] hover:border-[#00BFFF] hover:text-[#00BFFF] hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] transition-all duration-300"
            >
              VIEW SPECS
            </button>
          </motion.div>
        </motion.div>

        {/* Right Content - 3D Render & Mobile Fallback */}
        <motion.div 
          style={{ scale }}
          className="h-[500px] w-full relative z-20 flex items-center justify-center"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.5 }}
        >
          {/* Corner Brackets */}
          <div className="absolute top-4 left-4 w-8 h-8 border-t-2 border-l-2 border-prime opacity-50 z-30"></div>
          <div className="absolute top-4 right-4 w-8 h-8 border-t-2 border-r-2 border-prime opacity-50 z-30"></div>
          <div className="absolute bottom-4 left-4 w-8 h-8 border-b-2 border-l-2 border-prime opacity-50 z-30"></div>
          <div className="absolute bottom-4 right-4 w-8 h-8 border-b-2 border-r-2 border-prime opacity-50 z-30"></div>

          {/* Desktop 3D Canvas */}
          <div className="hidden lg:block w-full h-full relative" style={{ pointerEvents: 'none' }}>
            <ThreeErrorBoundary>
              <Suspense fallback={
                <div style={{
                  width: '100%', height: '600px',
                  display: 'flex', alignItems: 'center',
                  justifyContent: 'center', color: '#00BFFF'
                }}>
                  LOADING 3D MODEL...
                </div>
              }>
                <EnergyCanCanvas />
              </Suspense>
            </ThreeErrorBoundary>
          </div>

          {/* Mobile Fallback Image */}
          <div className="lg:hidden w-full h-full flex justify-center items-center">
             <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-64 bg-prime/40 rounded-full blur-[80px] mix-blend-screen z-0"></div>
             <img 
              src="https://images.unsplash.com/photo-1581006852262-e4307cf6283a?w=400" 
              alt="Neoz Energy Drink Can" 
              className="w-full h-auto max-h-[400px] object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)] animate-float-can mix-blend-screen scale-110 relative z-10 opacity-90"
             />
          </div>
        </motion.div>
      </div>
      
      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 transform -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-orbitron text-xs text-body/50 tracking-widest uppercase">Scroll Down</span>
        <div className="w-[1px] h-12 bg-dark/10 relative overflow-hidden">
          <div className="w-full h-1/2 bg-prime absolute top-0 left-0 animate-scroll-down"></div>
        </div>
      </motion.div>
    </section>
  );
};

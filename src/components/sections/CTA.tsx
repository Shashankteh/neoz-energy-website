import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export const CTA = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end end"]
  });

  const rotate = useTransform(scrollYProgress, [0, 1], [0, 90]);
  const scale = useTransform(scrollYProgress, [0, 1], [0.8, 1]);

  return (
    <section ref={containerRef} className="relative py-40 mb-10 overflow-hidden flex items-center justify-center min-h-[80vh] bg-white">
      {/* Dynamic Background */}
      <div className="absolute inset-0 bg-white z-0"></div>
      
      <motion.div 
        style={{ scale }}
        className="absolute w-[800px] h-[800px] rounded-full border border-dark/5 opacity-50 z-10"
      ></motion.div>
      <motion.div 
        style={{ scale: useTransform(scrollYProgress, [0, 1], [0.5, 1.2]) }}
        className="absolute w-[600px] h-[600px] rounded-full border border-prime/30 opacity-60 z-10"
      ></motion.div>
      <motion.div 
        style={{ rotate }}
        className="absolute w-[1000px] h-[1000px] rounded-full border-t border-r border-second/40 opacity-40 z-10"
      ></motion.div>

      <div className="relative z-20 text-center px-4 w-full max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="flex flex-col items-center"
        >
          <div className="w-24 h-1 bg-gradient-to-r from-prime via-second to-accent mb-8 shadow-sm"></div>
          
          <h2 className="text-5xl md:text-8xl lg:text-9xl font-orbitron font-black text-dark uppercase tracking-tighter mb-4">
            Unleash<br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-prime via-second to-prime animate-shimmer bg-[length:200%_auto] drop-shadow-sm">
              The Energy
            </span>
          </h2>
          
          <p className="text-xl md:text-2xl text-body/80 font-inter max-w-2xl mx-auto mb-12 mt-6">
            Join the elite tier of performers. Initialize your upgrade protocol today.
          </p>
          
          <button 
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            className="relative px-12 md:px-16 py-5 md:py-6 font-poppins font-black tracking-widest text-white bg-prime text-xl md:text-2xl rounded-sm overflow-hidden group shadow-[0_10px_30px_rgba(0,180,204,0.4)] hover:-translate-y-1 transition-transform"
          >
            <span className="relative z-10 flex items-center gap-4">
              SECURE SUPPLY <span>→</span>
            </span>
            <div className="absolute inset-0 bg-white/30 transform -translate-x-full skew-x-12 group-hover:animate-shimmer transition-all duration-700"></div>
          </button>
        </motion.div>
      </div>

      <div className="absolute bottom-0 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-dark/10 to-transparent z-10"></div>
    </section>
  );
};

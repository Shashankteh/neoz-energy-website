import React, { useRef, useState } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Play, Pause } from 'lucide-react';

export const PromoVideo = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.8, 1, 0.8]);
  const y = useTransform(scrollYProgress, [0, 1], [100, -100]);

  const togglePlay = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
      } else {
        videoRef.current.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <section id="about" ref={containerRef} className="py-20 bg-light overflow-hidden">
      <div className="max-w-7xl mx-auto relative h-[70vh] rounded-3xl overflow-hidden group">
        
        {/* Parallax Background Video/Image */}
        <motion.div 
          style={{ scale, y }}
          className="absolute inset-0 w-full h-[120%] -top-[10%] bg-cover bg-center"
          initial={{ filter: "grayscale(100%)" }}
          whileInView={{ filter: "grayscale(0%)" }}
          transition={{ duration: 1.5 }}
        >
          <video 
            ref={videoRef}
            src="https://www.w3schools.com/html/mov_bbb.mp4" 
            loop
            muted
            playsInline
            className="w-full h-full object-cover"
          />
        </motion.div>
        
        {/* Overlays */}
        <div className={`absolute inset-0 bg-dark/40 mix-blend-multiply transition-opacity duration-500 ${isPlaying ? 'opacity-0' : 'opacity-40'}`}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-dark/60 via-transparent to-dark/40 pointer-events-none"></div>

        {/* Content */}
        <div className={`absolute inset-0 flex flex-col items-center justify-center z-10 text-center px-4 transition-opacity duration-500 ${isPlaying ? 'opacity-0 hover:opacity-100' : 'opacity-100'}`}>
          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: "spring", bounce: 0.5 }}
            className="relative cursor-pointer"
            onClick={togglePlay}
          >
            <div className={`absolute inset-0 bg-prime rounded-full blur-2xl opacity-40 animate-pulse ${isPlaying ? 'hidden' : ''}`}></div>
            <button className="relative w-24 h-24 md:w-32 md:h-32 bg-white/20 backdrop-blur-md border border-white/40 rounded-full flex items-center justify-center hover:bg-prime hover:border-prime hover:scale-110 text-white hover:text-dark transition-all duration-300">
              {isPlaying ? <Pause className="w-10 h-10 md:w-14 md:h-14 fill-current" /> : <Play className="w-10 h-10 md:w-14 md:h-14 ml-2 fill-current" />}
            </button>
          </motion.div>
          
          <motion.h3 
            initial={{ y: 30, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="mt-8 text-3xl md:text-5xl font-orbitron font-bold text-white uppercase tracking-widest text-glow"
          >
            The Protocol
          </motion.h3>
        </div>
        
        {/* Glowing Borders */}
        <div className="absolute inset-0 border border-white/10 rounded-3xl pointer-events-none group-hover:border-prime/50 transition-colors duration-500"></div>
      </div>
    </section>
  );
};

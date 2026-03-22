import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ImageWithFallback } from '../ui/ImageWithFallback';

const images = [
  "https://images.unsplash.com/photo-1542314831-068cd1dbfeeb?w=600",
  "https://images.unsplash.com/photo-1547592180-85f173990554?w=600",
  "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=600",
  "https://images.unsplash.com/photo-1561758033-d89a9ad46330?w=600"
];

export const Gallery = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const y2 = useTransform(scrollYProgress, [0, 1], [150, -50]);
  const scale = useTransform(scrollYProgress, [0, 0.5, 1], [0.9, 1, 0.9]);

  return (
    <section id="gallery" ref={containerRef} className="py-24 bg-dark overflow-hidden relative border-t border-chrome/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8">
        <div className="flex flex-col md:flex-row justify-between items-end mb-16 px-4">
          <div className="text-center mb-16 relative z-10">
            <h2 className="hero-heading text-4xl md:text-5xl lg:text-6xl mb-4">DATA BANK</h2>
            <p className="text-[#C0C0C0] font-accent text-lg max-w-2xl mx-auto">Visual records of NEOZ operatives outperforming human limitations.</p>
          </div>
          <button className="hidden md:block font-rajdhani font-bold text-lg tracking-widest text-chrome hover:text-prime transition-colors uppercase border-b border-prime/0 hover:border-prime pb-1">
            View All Archives
          </button>
        </div>

        <motion.div style={{ scale }} className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 px-4">
          {images.map((item, index) => (
            <motion.div
              key={index}
              className={`relative rounded-xl overflow-hidden group ${
                index === 0 || index === 3 ? 'md:col-span-2 md:row-span-2' : ''
              }`}
              style={{
                border: '1px solid rgba(192,192,192,0.25)'
              }}
            >
              <div className="absolute inset-0 bg-prime/20 mix-blend-overlay z-10 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              <div className="aspect-w-16 aspect-h-9 h-full min-h-[300px]">
                <ImageWithFallback 
                  src={item} 
                  alt={`Gallery Archive ${index + 1}`}
                  loading="lazy"
                  width={600}
                  height={index === 0 || index === 3 ? 600 : 300}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
              </div>
              
              {/* Corner Accents */}
              <div className="absolute top-4 left-4 w-4 h-4 border-t-2 border-l-2 border-chrome opacity-50 group-hover:opacity-100 group-hover:border-prime transition-all duration-300 z-20" />
              <div className="absolute bottom-4 right-4 w-4 h-4 border-b-2 border-r-2 border-chrome opacity-50 group-hover:opacity-100 group-hover:border-accent transition-all duration-300 z-20" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

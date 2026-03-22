import React from 'react';
import { motion } from 'framer-motion';

const brands = [
  "CYBERLABS", "NEXUS CORP", "AETHER INDUSTRIES", "SYNTHETIX", 
  "QUANTUM DYNAMICS", "NEURO-LINK", "GRID RUNNERS", "VOID TECH"
];

export const BrandsMarquee = () => {
  return (
    <div className="w-full bg-chrome text-dark py-3 overflow-hidden whitespace-nowrap border-y border-white">
      <div className="flex gap-8 items-center">
        <motion.div
          animate={{ x: [0, -1000] }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
          className="flex space-x-16 px-8 items-center"
        >
          {[...brands, ...brands, ...brands].map((brand, i) => (
            <div key={i} className="flex items-center space-x-16">
              <span className="font-orbitron font-bold text-2xl md:text-3xl text-body/30 tracking-widest hover:text-prime transition-all duration-300 select-none">
                {brand}
              </span>
              <span className="text-prime/40">✦</span>
            </div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

import React from 'react';
import { motion } from 'framer-motion';
import { Zap, Brain, Crosshair, Battery, Activity, Flame } from 'lucide-react';

const benefits = [
  {
    title: "Instant Override",
    desc: "Bypass fatigue within 10 minutes of intake.",
    icon: <Zap className="w-8 h-8" />,
    colSpan: "md:col-span-2",
    color: "#00BFFF",
    delay: 0.1
  },
  {
    title: "Neuro-Sync",
    desc: "Seamless mind-muscle connection.",
    icon: <Brain className="w-8 h-8" />,
    colSpan: "md:col-span-1",
    color: "#FF1493",
    delay: 0.2
  },
  {
    title: "Laser Focus",
    desc: "Zero distractions. Complete tunnel vision on your target.",
    icon: <Crosshair className="w-8 h-8" />,
    colSpan: "md:col-span-1",
    color: "#39FF14",
    delay: 0.3
  },
  {
    title: "Endurance Pro",
    desc: "Extended half-life formula keeps you going for 6+ hours.",
    icon: <Battery className="w-8 h-8" />,
    colSpan: "md:col-span-2",
    color: "#00BFFF",
    delay: 0.4
  },
  {
    title: "Heart Rhythm",
    desc: "Optimized cardiovascular support.",
    icon: <Activity className="w-8 h-8" />,
    colSpan: "md:col-span-1",
    color: "#FF1493",
    delay: 0.5
  },
  {
    title: "Metabolic Burn",
    desc: "Thermogenic properties to convert fat to energy.",
    icon: <Flame className="w-8 h-8" />,
    colSpan: "md:col-span-2",
    color: "#39FF14",
    delay: 0.6
  }
];

export const Benefits = () => {
  return (
    <section id="benefits" className="py-24 bg-dark relative z-10 border-t border-chrome/20">
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-orbitron font-black text-chrome mb-4">
            BIOLOGICAL <span className="text-transparent bg-clip-text bg-gradient-to-r from-prime to-accent drop-shadow-[0_0_8px_rgba(0,191,255,0.5)]">UPGRADES</span>
          </h2>
          <p className="font-rajdhani text-lg text-chrome/80 max-w-2xl mx-auto">
            Our proprietary cybernetic formulas deliver measurable enhancements to your human hardware.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {benefits.map((benefit, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.95, y: 30 }}
              whileInView={{ opacity: 1, scale: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: benefit.delay }}
              className={`${benefit.colSpan}`}
            >
              <div className="h-full bg-dark/60 backdrop-blur-md rounded-2xl p-8 border border-chrome/30 hover:border-prime transition-colors group cursor-pointer shadow-[0_4px_20px_rgba(0,0,0,0.5)] hover:shadow-[0_0_20px_rgba(0,191,255,0.4)] relative overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                
                <div 
                  className="w-16 h-16 rounded-full flex items-center justify-center mb-6 bg-dark border border-chrome/50 relative z-10 transition-colors group-hover:border-prime"
                  style={{ color: benefit.color }}
                >
                  {benefit.icon}
                </div>
                
                <h3 className="text-2xl font-orbitron font-bold text-chrome mb-3 group-hover:text-prime transition-colors relative z-10">{benefit.title}</h3>
                <p className="text-chrome/70 font-rajdhani leading-relaxed text-lg relative z-10">{benefit.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

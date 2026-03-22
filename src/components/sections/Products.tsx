import React, { useState } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ShoppingCart, Zap, Shield, Flame } from 'lucide-react';
import { triggerToast } from '../ui/Toast';
import { ImageWithFallback } from '../ui/ImageWithFallback';

const products = [
  {
    id: 1,
    name: "NEOZ ZERO",
    tagline: "Absolute Focus. Zero Sugar.",
    price: "$34.99",
    color: "#00BFFF",
    image: "https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=500",
    stats: { energy: 95, focus: 100, pump: 80 }
  },
  {
    id: 2,
    name: "NEOZ RADIOACTIVE",
    tagline: "Unleash the Beast.",
    price: "$39.99",
    color: "#39FF14",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85cd64?w=500",
    stats: { energy: 100, focus: 85, pump: 95 }
  },
  {
    id: 3,
    name: "NEOZ NEBULA",
    tagline: "Cosmic Endurance.",
    price: "$37.99",
    color: "#FF1493",
    image: "https://images.unsplash.com/photo-1527960471264-932f39eb5846?w=500",
    stats: { energy: 90, focus: 90, pump: 90 }
  }
];

const TiltCard = ({ product }: { product: typeof products[0] }) => {
  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 20 });
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 20 });

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"]);
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"]);

  const [isHovered, setIsHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;
    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;
    x.set(mouseX / width - 0.5);
    y.set(mouseY / height - 0.5);
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
    setIsHovered(false);
  };

  return (
    <motion.div
      style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      className={`relative w-full h-[500px] rounded-2xl glass p-6 cursor-pointer border border-dark/5 transition-colors duration-500`}
    >
      {/* Glow Effect */}
      <motion.div 
        className="absolute inset-0 rounded-2xl opacity-0 blur-xl transition-opacity duration-300 -z-10"
        style={{ backgroundColor: product.color }}
        animate={{ opacity: isHovered ? 0.3 : 0 }}
      />
      
      {/* Border Glow on Hover */}
      <div 
        className="absolute inset-0 rounded-2xl border-2 transition-all duration-300 z-10 pointer-events-none border-transparent"
        style={{ borderColor: isHovered ? product.color : 'transparent' }}
      ></div>

      <div style={{ transform: "translateZ(50px)" }} className="relative h-1/2 rounded-xl overflow-hidden mb-6 z-20 shadow-lg border border-chrome/20">
        <div className="absolute inset-0 bg-dark/10 z-10 mix-blend-multiply"></div>
        <ImageWithFallback src={product.image} alt={product.name} width={500} height={500} className="w-full h-full object-cover filter brightness-90 contrast-110" loading="lazy" />
        <div 
          className="absolute inset-0 z-20 opacity-30 mix-blend-overlay"
          style={{ backgroundColor: product.color }}
        ></div>
      </div>

      <div style={{ transform: "translateZ(30px)" }} className="relative z-20 flex flex-col h-[40%] justify-between">
        <div>
          <h3 className="font-orbitron font-bold text-3xl mb-1 text-dark" style={{ textShadow: `0 0 10px ${product.color}44`, color: isHovered ? product.color : '#0A0A2E' }}>
            {product.name}
          </h3>
          <p className="text-body/60 font-inter text-sm mb-4 uppercase tracking-wider">{product.tagline}</p>
          
          <ul className="space-y-3 mb-6">
            {Object.entries(product.stats).map(([key, value], i) => (
              <li key={i} className="flex items-center text-body font-rajdhani text-sm uppercase font-bold">
                <span style={{ color: product.color }} className="mr-2 w-16">{key}</span>
                <div className="flex-1 bg-dark/10 h-1.5 rounded-full overflow-hidden ml-2 border border-chrome/10">
                  <div style={{ backgroundColor: product.color, width: `${value}%` }} className="h-full shadow-[0_0_10px_currentColor]"></div>
                </div>
                <span className="ml-3 font-orbitron">{value}</span>
              </li>
            ))}
          </ul>
        </div>
        
        <button 
          onClick={() => triggerToast("Added to cart! 🛒")}
          className="w-full py-4 mt-8 bg-chrome text-dark font-heading font-bold tracking-[0.12em] uppercase rounded-sm hover:scale-[1.02] transition-transform flex items-center justify-center gap-2"
        >
          <ShoppingCart className="w-5 h-5" />
          ADD TO CART
        </button>
      </div>
    </motion.div>
  );
};

export const Products = () => {
  return (
    <section id="products" className="py-24 bg-dark relative z-10">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="text-center mb-16">
          <h2 className="hero-heading text-4xl md:text-5xl lg:text-6xl mb-4">THE ARSENAL</h2>
          <p className="text-[#C0C0C0] font-accent text-lg max-w-2xl mx-auto">Choose your enhancement protocol. Each formula is engineered for specific performance vectors.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product, i) => (
            <motion.div
              key={product.id}
              className="group relative rounded-xl overflow-hidden backdrop-blur-md"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,255,0.04), rgba(192,192,192,0.08))',
                border: '1px solid rgba(192,192,192,0.25)'
              }}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.6, delay: i * 0.2 }}
            >
              <TiltCard product={product} />
            </motion.div>
          ))}
        </div>
      </div>
      
      {/* Background decorations */}
      <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/10 to-transparent"></div>
    </section>
  );
};

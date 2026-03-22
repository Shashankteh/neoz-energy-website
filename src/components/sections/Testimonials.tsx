import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Quote } from 'lucide-react';

const testimonials = [
  {
    name: "ALEX CHEN",
    role: "PRO ESPORTS ATHLETE",
    content: "The mental clarity is unmatched. No jitters, no crash, just 6 hours of straight flow state. NEOZ changed my competitive baseline.",
    image: "https://i.pravatar.cc/150?img=11",
    rating: 5
  },
  {
    name: "SARAH JENKINS",
    role: "SENIOR DEVELOPER",
    content: "When debugging legacy code at 3 AM, standard caffeine doesn't cut it. The neuro-blend in this formula is like a software update for my brain.",
    image: "https://i.pravatar.cc/150?img=5",
    rating: 5
  },
  {
    name: "MARCUS WRIGHT",
    role: "CREATIVE DIRECTOR",
    content: "I need sustained energy to push through 12-hour set days. NEOZ gives me the exact output I need without sacrificing my sleep schedule later.",
    image: "https://i.pravatar.cc/150?img=8",
    rating: 5
  }
];

export const Testimonials = () => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section className="py-32 bg-white relative overflow-hidden">
      <div className="absolute top-1/2 left-0 w-1/3 h-1/2 bg-prime/5 rounded-full blur-[150px] pointer-events-none mix-blend-multiply"></div>

      <div className="max-w-6xl mx-auto px-6 md:px-12 relative z-10">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-orbitron font-black uppercase text-dark">
            System <span className="text-accent drop-shadow-[0_0_10px_rgba(123,47,190,0.3)]">Feedback</span>
          </h2>
        </div>

        <div className="relative max-w-4xl mx-auto">
          {/* Slider Controls */}
          <div className="absolute top-1/2 -translate-y-1/2 -left-4 md:-left-12 z-20">
            <button onClick={prev} className="w-12 h-12 rounded-full glass bg-white/80 flex items-center justify-center hover:border-prime hover:text-prime transition-all shadow-sm">
              <ChevronLeft />
            </button>
          </div>
          <div className="absolute top-1/2 -translate-y-1/2 -right-4 md:-right-12 z-20">
            <button onClick={next} className="w-12 h-12 rounded-full glass bg-white/80 flex items-center justify-center hover:border-prime hover:text-prime transition-all shadow-sm">
              <ChevronRight />
            </button>
          </div>

          <div className="overflow-hidden relative h-[450px] md:h-[350px]">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.5, ease: "easeInOut" }}
                className="absolute inset-0 glass bg-white/60 p-8 md:p-12 rounded-3xl border border-dark/5 flex flex-col justify-between shadow-sm"
              >
                <Quote className="absolute top-6 right-8 w-16 h-16 text-dark/5" />
                
                <div className="flex mb-6">
                  {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                    <span key={i} className="text-prime text-xl">★</span>
                  ))}
                </div>
                
                <p className="font-inter text-xl md:text-2xl text-body leading-relaxed max-w-3xl relative z-10 italic">
                  "{testimonials[currentIndex].content}"
                </p>
                
                <div className="flex items-center gap-4 mt-8 pt-6 border-t border-dark/10">
                  <img 
                    src={testimonials[currentIndex].image} 
                    alt={testimonials[currentIndex].name} 
                    className="w-14 h-14 rounded-full border-2 border-prime object-cover hover:scale-105 transition-all shadow-[0_4px_10px_rgba(0,180,204,0.3)]"
                    loading="lazy"
                  />
                  <div>
                    <h4 className="font-orbitron font-bold tracking-wider text-dark">
                      {testimonials[currentIndex].name}
                    </h4>
                    <p className="font-poppins text-xs text-prime font-semibold tracking-widest uppercase mt-1">
                      {testimonials[currentIndex].role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
          
          <div className="flex justify-center mt-8 gap-3">
            {testimonials.map((_, i) => (
              <button 
                key={i} 
                onClick={() => setCurrentIndex(i)}
                className={`w-3 h-3 rounded-full transition-all ${i === currentIndex ? 'bg-prime w-8 box-glow' : 'bg-white/20'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

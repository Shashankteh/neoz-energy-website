import React from 'react';
import { Zap, Instagram, Twitter, Facebook, Youtube, ArrowRight } from 'lucide-react';
import { triggerToast } from '../ui/Toast';

export const Footer = () => {
  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    triggerToast('Subscribed to newsletter successfully!');
  };

  return (
    <footer id="contact" className="bg-dark pt-20 pb-10 border-t border-chrome/30 overflow-hidden relative">
      <div className="absolute inset-0 scanlines pointer-events-none opacity-20"></div>
      <div className="max-w-7xl mx-auto px-6 md:px-12 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-1 md:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2 mb-6 cursor-pointer" onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}>
              <Zap className="w-8 h-8 text-[#00BFFF] drop-shadow-[0_0_8px_rgba(0,191,255,0.8)]" />
              <span className="font-heading font-black text-3xl tracking-wider text-transparent bg-clip-text bg-[linear-gradient(180deg,#ffffff,#aaaaaa,#666666,#aaaaaa,#ffffff)] transition-colors">
                NEO<span className="text-transparent bg-clip-text bg-[linear-gradient(180deg,#00BFFF,#FF1493)] drop-shadow-[0_0_8px_rgba(0,191,255,0.5)]">Z</span>
              </span>
            </div>
            <p className="text-chrome/70 font-rajdhani mb-6 text-lg">
              Next-generation performance protocol. Engineered for the digital age and built for absolute dominance.
            </p>
            <div className="flex space-x-4">
              {[Instagram, Twitter, Facebook, Youtube].map((Icon, idx) => (
                <a key={idx} href="#" className="w-10 h-10 rounded-full glass bg-white/50 flex items-center justify-center text-dark hover:text-white hover:bg-prime hover:border-prime transition-all shadow-sm">
                  <Icon size={20} />
                </a>
              ))}
            </div>
          </div>
          
          <div>
            <h4 className="font-orbitron font-bold tracking-wider mb-6 text-xl text-chrome">Quick Links</h4>
            <ul className="space-y-4 font-rajdhani text-chrome/70 text-lg">
              {['Home', 'Products', 'Ingredients', 'FAQ', 'Contact'].map((link) => (
                <li key={link}>
                  <a href={`#${link.toLowerCase()}`} className="hover:text-prime transition-colors flex items-center gap-2 group font-medium">
                    <span className="w-0 h-[2px] bg-prime group-hover:w-4 transition-all duration-300"></span>
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="font-orbitron font-bold text-chrome mb-6 tracking-wider">JOIN THE NETWORK</h4>
            <p className="text-chrome/70 font-rajdhani text-lg mb-4">
              Subscribe for early access to new protocols and exclusive drops.
            </p>
            <form onSubmit={handleSubscribe} className="flex flex-col gap-3">
              <input 
                type="email" 
                placeholder="Enter email address" 
                required
                className="bg-dark/50 border border-chrome/30 text-chrome px-4 py-3 rounded-sm font-rajdhani focus:outline-none focus:border-prime transition-colors"
              />
              <button 
                type="submit"
                className="bg-chrome text-dark font-rajdhani font-bold text-lg uppercase tracking-widest py-3 rounded-sm hover:bg-light border border-light transition-colors flex justify-center items-center gap-2 group shadow-[0_0_15px_rgba(0,191,255,0.3)] hover:shadow-[0_0_20px_rgba(0,191,255,0.6)]"
              >
                Access
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-chrome/20 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-chrome/50 font-rajdhani text-sm">
            &copy; {new Date().getFullYear()} NEOZ ENERGY PROTOCOL. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-chrome/50 hover:text-prime font-rajdhani text-sm transition-colors">Privacy Policy</a>
            <a href="#" className="text-chrome/50 hover:text-prime font-rajdhani text-sm transition-colors">Terms of Service</a>
            <a href="#" className="text-chrome/50 hover:text-prime font-rajdhani text-sm transition-colors">Shipping</a>
          </div>
        </div>
      </div>
      
      {/* Background glow */}
      <div className="absolute top-0 left-0 w-full h-[1px] bg-[linear-gradient(90deg,transparent,#ffffff,#aaaaaa,#666666,#aaaaaa,#ffffff,transparent)] opacity-80"></div>
    </footer>
  );
};

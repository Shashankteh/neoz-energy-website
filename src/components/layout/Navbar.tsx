import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Menu, X, Zap } from 'lucide-react';
import { cn } from '../../lib/utils';

const navLinks = ['Home', 'Products', 'About', 'Gallery', 'Contact'];

export const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav 
      className={cn(
        "fixed w-full z-50 transition-all duration-300",
        isScrolled 
          ? "bg-[rgba(10,10,26,0.95)] backdrop-blur-[20px] border-b border-[rgba(192,192,192,0.3)] shadow-[0_4px_30px_rgba(0,0,0,0.5)] py-4" 
          : "bg-transparent py-6"
      )}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 md:px-12">
        {/* Logo */}
        <div className="flex items-center gap-2 group cursor-pointer" onClick={() => document.getElementById('home')?.scrollIntoView({ behavior: 'smooth' })}>
          <Zap className="w-8 h-8 text-[#00BFFF] transition-colors drop-shadow-[0_0_8px_rgba(0,191,255,0.8)]" />
          <span className="font-heading font-black text-2xl tracking-wider text-transparent bg-clip-text bg-[linear-gradient(180deg,#ffffff,#aaaaaa,#666666,#aaaaaa,#ffffff)] transition-colors">
            NEO<span className="text-transparent bg-clip-text bg-[linear-gradient(180deg,#00BFFF,#FF1493)] drop-shadow-[0_0_8px_rgba(0,191,255,0.5)]">Z</span>
          </span>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-8">
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-accent text-base tracking-[0.08em] font-semibold text-[#C0C0C0] hover:text-[#00BFFF] hover:drop-shadow-[0_0_8px_rgba(0,191,255,0.8)] transition-all uppercase relative group"
            >
              {link}
              <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-[#00BFFF] transition-all duration-300 group-hover:w-full drop-shadow-[0_0_5px_rgba(0,191,255,0.8)]"></span>
            </a>
          ))}
        </div>

        {/* Action Button */}
        <div className="hidden md:flex items-center space-x-6">
          <button 
            onClick={() => document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-6 py-[10px] font-heading font-bold text-[#000] tracking-[0.1em] rounded-sm hover:scale-105 transition-all duration-300 uppercase"
            style={{ 
              background: 'linear-gradient(135deg, #00BFFF, #0066FF)',
              boxShadow: '0 0 25px rgba(0,191,255,0.5)'
            }}
          >
            BUY NOW
          </button>
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden text-chrome hover:text-prime transition-colors"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          exit={{ opacity: 0, height: 0 }}
          className="md:hidden bg-[rgba(10,10,26,0.95)] backdrop-blur-[20px] shadow-lg mt-4 border border-[rgba(192,192,192,0.3)] rounded-lg overflow-hidden flex flex-col items-center py-6 space-y-4"
        >
          {navLinks.map((link) => (
            <a
              key={link}
              href={`#${link.toLowerCase()}`}
              className="font-accent tracking-[0.08em] text-lg font-semibold text-[#C0C0C0] hover:text-[#00BFFF] hover:drop-shadow-[0_0_8px_rgba(0,191,255,0.8)] transition-all uppercase"
              onClick={() => {
                setMobileMenuOpen(false);
                document.getElementById(link.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              {link}
            </a>
          ))}
          <button 
            onClick={() => {
              setMobileMenuOpen(false);
              document.getElementById('products')?.scrollIntoView({ behavior: 'smooth' });
            }}
            className="mt-4 px-8 py-3 font-heading tracking-[0.1em] uppercase font-bold text-[#000] rounded-sm transition-all hover:scale-105"
            style={{ 
              background: 'linear-gradient(135deg, #00BFFF, #0066FF)',
              boxShadow: '0 0 25px rgba(0,191,255,0.5)'
            }}
          >
            BUY NOW
          </button>
        </motion.div>
      )}
    </nav>
  );
};

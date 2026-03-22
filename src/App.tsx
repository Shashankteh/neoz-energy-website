import React from 'react';
import { ReactLenis } from '@studio-freight/react-lenis';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { CustomCursor } from './components/ui/CustomCursor';
import { Hero } from './components/sections/Hero';
import { BrandsMarquee } from './components/sections/BrandsMarquee';
import { Products } from './components/sections/Products';
import { Ingredients } from './components/sections/Ingredients';
import { Benefits } from './components/sections/Benefits';
import { PromoVideo } from './components/sections/PromoVideo';
import { Testimonials } from './components/sections/Testimonials';
import { Gallery } from './components/sections/Gallery';
import { CTA } from './components/sections/CTA';
import { ToastContainer } from './components/ui/Toast';

function App() {
  return (
    <ReactLenis root options={{ lerp: 0.1, duration: 1.5, smoothWheel: true }}>
      <div className="bg-light min-h-screen text-body font-inter selection:bg-prime selection:text-white">
        <CustomCursor />
        <ToastContainer />
        <Navbar />
        
        <main>
          <Hero />
          <BrandsMarquee />
          <Products />
          <Ingredients />
          <Benefits />
          <PromoVideo />
          <Testimonials />
          <Gallery />
          <CTA />
        </main>

        <Footer />
      </div>
    </ReactLenis>
  );
}

export default App;

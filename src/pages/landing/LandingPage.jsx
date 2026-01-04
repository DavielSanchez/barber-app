import React from 'react';
import LandingLayout from './LandingLayout';
import Hero from './sections/Hero';
import BentoFeatures from './sections/BentoFeatures';
import Pricing from './sections/Pricing';

const LandingPage = () => {
  return (
    <LandingLayout>
      <Hero />
      
      {/* MARQUEE TEXT */}
      <div className="py-10 bg-white/[0.02] border-y border-white/5 overflow-hidden flex">
        <div className="flex gap-10 animate-marquee whitespace-nowrap">
          {[1,2,3,4].map(i => (
            <span key={i} className="text-[10px] font-black uppercase tracking-[1em] text-white/20">
              PREMIUM MANAGEMENT • ELITE BARBER SOFTWARE • SCALABLE SOLUTIONS • 
            </span>
          ))}
        </div>
      </div>

      <BentoFeatures />
      <Pricing />
    </LandingLayout>
  );
};

export default LandingPage;
import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '../constants';

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      <motion.div 
        initial={{ scale: 1.1 }}
        animate={{ scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="absolute inset-0"
      >
        <img 
          src={IMAGES.HERO} 
          alt="Luxury Wine Cellar" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-reserve-burgundy/20 via-reserve-ink/80 to-reserve-ink" />
      </motion.div>

      <div className="relative h-full max-w-7xl mx-auto px-10 flex flex-col justify-center items-center text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="max-w-3xl"
        >
          <span className="text-reserve-gold text-xs uppercase tracking-[0.4em] mb-6 block font-sans font-semibold">
            Exclusive Fairfield County Concierge
          </span>
          <h1 className="text-reserve-paper text-6xl md:text-8xl leading-none mb-10 font-light italic tracking-tight">
            The Art of the <br />
            <span className="not-italic font-serif font-medium">Rare Vintage</span>
          </h1>
          
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <button className="bg-reserve-paper text-reserve-ink px-10 py-5 text-[11px] uppercase tracking-[0.2em] font-sans font-bold hover:bg-reserve-paper/90 transition-all">
              Shop Curated Collection
            </button>
            <button className="bg-transparent border border-reserve-paper/30 text-reserve-paper px-10 py-5 text-[11px] uppercase tracking-[0.2em] font-sans font-bold hover:bg-reserve-paper hover:text-reserve-ink transition-all">
              Private Tastings
            </button>
          </div>
        </motion.div>
      </div>

      <div className="absolute bottom-10 right-10 text-[10px] text-white/50 uppercase tracking-[0.2em] font-sans font-medium">
        Est. 1994 &bull; Greenwich &bull; Southport &bull; Westport
      </div>
    </section>
  );
}

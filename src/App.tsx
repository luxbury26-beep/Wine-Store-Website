/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { motion } from 'motion/react';
import { Instagram, Facebook, Twitter, MapPin, Phone, Mail, ArrowRight } from 'lucide-react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import CategoryFilter from './components/CategoryFilter';
import Cart from './components/Cart';
import { PRODUCTS, EVENTS, IMAGES } from './constants';
import { Product } from './types';

export default function App() {
  const [activeCategory, setActiveCategory] = React.useState('All');
  const [cartItems, setCartItems] = React.useState<{ product: Product; quantity: number }[]>([]);
  const [isCartOpen, setIsCartOpen] = React.useState(false);

  const filteredProducts = activeCategory === 'All' 
    ? PRODUCTS 
    : PRODUCTS.filter(p => p.type === activeCategory);

  const addToCart = (product: Product) => {
    setCartItems(prev => {
      const existing = prev.find(item => item.product.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.product.id === product.id 
            ? { ...item, quantity: item.quantity + 1 } 
            : item
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    setIsCartOpen(true);
  };

  const updateQuantity = (id: string, delta: number) => {
    setCartItems(prev => prev.map(item => {
      if (item.product.id === id) {
        const newQty = Math.max(0, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }).filter(item => item.quantity > 0));
  };

  const removeFromCart = (id: string) => {
    setCartItems(prev => prev.filter(item => item.product.id !== id));
  };

  return (
    <div className="min-h-screen">
      <Navbar 
        cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} 
        onOpenCart={() => setIsCartOpen(true)} 
      />
      
      <main>
        <Hero />

        {/* Mainland Grid Section */}
        <section className="grid grid-cols-12 max-w-[1440px] mx-auto border-b border-reserve-border min-h-[800px]">
          {/* Main Journal / Journal Section */}
          <div className="col-span-12 lg:col-span-8 p-10 lg:p-20 border-r border-reserve-border">
            <div className="flex justify-between items-end mb-16">
              <div>
                <span className="text-reserve-burgundy text-[10px] uppercase tracking-[0.4em] font-sans font-bold mb-4 block">
                  The Sommelier's Journal
                </span>
                <h2 className="text-4xl md:text-5xl lg:text-6xl italic">Staff Selections</h2>
              </div>
              <CategoryFilter 
                activeCategory={activeCategory} 
                onCategoryChange={setActiveCategory} 
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-12 gap-y-20">
              {filteredProducts.map((product) => (
                <ProductCard 
                  key={product.id} 
                  product={product} 
                  onAddToCart={addToCart} 
                />
              ))}
            </div>
          </div>

          {/* Sidebar Section */}
          <div className="col-span-12 lg:col-span-4 bg-reserve-sidebar p-10 lg:p-20 flex flex-col">
            <h2 className="text-xs uppercase tracking-[0.3em] font-sans mb-10 font-bold border-b border-reserve-border pb-4">
              Upcoming Events
            </h2>
            <div className="space-y-10 flex-1">
              {EVENTS.map((event) => (
                <div key={event.id} className="flex items-start space-x-6 border-b border-reserve-border pb-8 last:border-0 group cursor-pointer">
                  <div className="text-3xl font-light italic leading-none text-reserve-burgundy">
                    {event.date.split(' ')[1].replace(',', '')}
                    <span className="text-[10px] block uppercase not-italic tracking-widest mt-1 text-reserve-ink/40">
                      {event.date.split(' ')[0]}
                    </span>
                  </div>
                  <div>
                    <h4 className="text-sm uppercase font-bold tracking-tight mb-2 group-hover:text-reserve-burgundy transition-colors">
                      {event.title}
                    </h4>
                    <p className="text-[11px] text-reserve-ink/60 leading-relaxed font-sans">
                      {event.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="mt-20">
              <button className="w-full py-5 border border-reserve-ink text-[10px] uppercase tracking-widest font-sans font-bold hover:bg-reserve-ink hover:text-white transition-all">
                Book Private Masterclass
              </button>
            </div>
          </div>
        </section>

        {/* Full Width Visual Break */}
        <section className="relative py-48 overflow-hidden bg-reserve-ink text-reserve-paper">
          <div className="absolute inset-0 opacity-40">
            <img 
              src={IMAGES.RED_WINE} 
              className="w-full h-full object-cover"
              referrerPolicy="no-referrer"
            />
          </div>
          <div className="relative max-w-4xl mx-auto px-10 text-center">
            <h2 className="text-5xl md:text-7xl font-light italic mb-10">Bespoke Cellar Services</h2>
            <p className="text-reserve-gold text-xs uppercase tracking-[0.3em] mb-12 font-sans font-semibold">
              Valuation • Acquisition • Management
            </p>
            <button className="text-reserve-paper border-b border-reserve-paper/30 pb-2 uppercase tracking-[0.3em] text-[10px] font-sans font-bold hover:text-reserve-gold hover:border-reserve-gold transition-all inline-flex items-center gap-3">
              Consult Our Specialists <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </section>

        {/* Newsletter / Footer Bar */}
        <section className="bg-reserve-ink text-reserve-paper px-10 py-12 flex flex-col md:flex-row justify-between items-center border-t border-white/10">
          <div className="flex flex-col mb-8 md:mb-0 w-full md:w-auto">
            <span className="text-[9px] uppercase tracking-[0.3em] mb-4 text-white/50 font-sans font-bold">The Newsletter</span>
            <div className="flex border-b border-white/20 pb-2 max-w-md">
              <input 
                type="email" 
                placeholder="Email Address" 
                className="bg-transparent text-[12px] w-full lg:w-80 outline-none font-sans uppercase tracking-widest"
              />
              <button className="text-[10px] uppercase tracking-widest ml-4 font-sans font-bold hover:text-reserve-gold transition-colors">
                Subscribe
              </button>
            </div>
          </div>
          <div className="text-center md:text-right">
            <span className="text-[10px] uppercase tracking-widest block mb-1 text-white/70 font-sans font-bold">Local Delivery to Fairfield County</span>
            <span className="text-[10px] text-white/40 font-sans">Greenwich &bull; Darien &bull; Southport &bull; Westport</span>
          </div>
        </section>
      </main>

      <footer className="bg-reserve-paper py-20 px-10 border-t border-reserve-border">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-20">
          <div className="flex flex-col gap-8 max-w-sm">
            <div className="flex items-center gap-3">
              <span className="font-serif text-2xl lg:text-3xl tracking-[0.1em] font-bold uppercase whitespace-nowrap">
                <span className="text-reserve-burgundy">The Reserve</span>
                <span className="font-light italic ml-2">& Co.</span>
              </span>
            </div>
            <p className="text-[11px] text-reserve-ink/40 tracking-wider leading-relaxed font-sans font-medium uppercase">
              A bespoke wine retail destination and digital concierge serving coastal Connecticut since 1998. Curating excellence for the discerning collector.
            </p>
            <div className="flex gap-8">
              <Instagram className="w-4 h-4 text-reserve-ink/40 hover:text-reserve-burgundy transition-colors cursor-pointer" />
              <Facebook className="w-4 h-4 text-reserve-ink/40 hover:text-reserve-burgundy transition-colors cursor-pointer" />
              <Twitter className="w-4 h-4 text-reserve-ink/40 hover:text-reserve-burgundy transition-colors cursor-pointer" />
            </div>
          </div>

          <div className="flex flex-col gap-8 text-right">
            <div className="flex flex-col gap-2">
              <span className="text-[10px] uppercase tracking-[0.4em] font-sans font-bold text-reserve-ink/80">Local Concierge</span>
              <span className="text-[11px] text-reserve-ink/40 font-sans tracking-widest uppercase">1242 Post Road, Fairfield, CT 06824</span>
              <span className="text-[11px] text-reserve-ink/40 font-sans tracking-widest uppercase">Concierge@ReserveFairfield.com</span>
            </div>
            <div className="flex flex-col md:flex-row gap-6 justify-end items-center text-[8px] text-reserve-ink/30 uppercase tracking-[0.3em] font-sans font-bold pt-10 border-t border-reserve-border">
              <a href="#" className="hover:text-reserve-burgundy transition-colors">Shipping & Returns</a>
              <a href="#" className="hover:text-reserve-burgundy transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-reserve-burgundy transition-colors">Terms of Service</a>
              <span>© 2026 THE RESERVE</span>
            </div>
          </div>
        </div>
      </footer>

      <Cart 
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={updateQuantity}
        onRemove={removeFromCart}
      />
    </div>
  );
}

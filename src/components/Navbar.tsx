import React from 'react';
import { ShoppingBag, Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

export default function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [isScrolled, setIsScrolled] = React.useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  React.useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <nav 
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 border-b ${
          isScrolled ? 'bg-reserve-paper/95 backdrop-blur-md py-4' : 'bg-transparent py-6'
        } border-reserve-border`}
      >
        <div className="max-w-7xl mx-auto px-10 flex items-center justify-between">
          <div className="flex items-center gap-10">
            <button 
              className="lg:hidden p-2 -ml-2"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu className="w-5 h-5 text-reserve-ink" />
            </button>
            
            <div className="hidden lg:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] font-sans font-semibold">
              <a href="#" className="hover:opacity-50 transition-opacity">Shop All</a>
              <a href="#" className="hover:opacity-50 transition-opacity">Regions</a>
              <a href="#" className="hover:opacity-50 transition-opacity">Events</a>
            </div>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2 text-center">
            <div className="flex items-center justify-center gap-3">
              <span className="font-serif text-2xl lg:text-3xl tracking-[0.1em] font-bold uppercase whitespace-nowrap">
                <span className="text-reserve-burgundy">The Reserve</span>
                <span className="font-light italic ml-2">& Co.</span>
              </span>
            </div>
          </div>

          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-10 text-[11px] uppercase tracking-[0.2em] font-sans font-semibold">
              <a href="#" className="hover:opacity-50 transition-opacity">Cellar Services</a>
              <button 
                className="hover:opacity-50 transition-opacity"
                onClick={onOpenCart}
              >
                Cart ({cartCount})
              </button>
            </div>
            
            <div className="flex items-center gap-4 lg:hidden">
              <button 
                className="relative p-2"
                onClick={onOpenCart}
              >
                <ShoppingBag className="w-5 h-5" />
                {cartCount > 0 && (
                  <span className="absolute top-1 right-1 bg-reserve-burgundy text-white text-[8px] w-4 h-4 rounded-full flex items-center justify-center font-sans">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>
      </nav>

      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, x: -100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -100 }}
            className="fixed inset-0 z-[60] bg-reserve-paper p-8 lg:hidden"
          >
            <button 
              className="absolute top-8 right-8"
              onClick={() => setIsMobileMenuOpen(false)}
            >
              <X className="w-6 h-6" />
            </button>
            
            <div className="flex flex-col gap-8 mt-16">
              <span className="text-[10px] uppercase tracking-[0.3em] text-reserve-gold font-semibold">Discovery</span>
              <div className="flex flex-col gap-6 text-3xl font-serif">
                <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Shop All</a>
                <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Staff Picks</a>
                <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Regions</a>
                <a href="#" onClick={() => setIsMobileMenuOpen(false)}>Events</a>
                <a href="#" onClick={() => setIsMobileMenuOpen(false)}>About Us</a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

import { X, Minus, Plus, Trash2, ArrowRight, ShoppingBag } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Product } from '../types';

interface CartProps {
  isOpen: boolean;
  onClose: () => void;
  items: { product: Product; quantity: number }[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemove: (id: string) => void;
}

export default function Cart({ isOpen, onClose, items, onUpdateQuantity, onRemove }: CartProps) {
  const total = items.reduce((sum, item) => sum + item.product.price * item.quantity, 0);

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 z-[100] backdrop-blur-sm"
          />
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed right-0 top-0 h-full w-full max-w-md bg-reserve-paper z-[101] shadow-2xl flex flex-col border-l border-reserve-border"
          >
            <div className="p-10 border-b border-reserve-border flex items-center justify-between">
              <h2 className="text-3xl font-serif italic tracking-tight">Your Cellar</h2>
              <button onClick={onClose} className="p-2 hover:rotate-90 transition-transform">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-10 custom-scrollbar">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-reserve-ink/20">
                  <ShoppingBag className="w-12 h-12 mb-6 stroke-[1px]" />
                  <p className="uppercase tracking-[0.3em] text-[10px] font-sans font-bold">Your cellar is empty</p>
                </div>
              ) : (
                <div className="flex flex-col gap-10">
                  {items.map((item) => (
                    <div key={item.product.id} className="flex gap-8">
                      <div className="w-24 aspect-[3/4] bg-reserve-sidebar overflow-hidden shrink-0 shadow-md">
                        <img 
                          src={item.product.image} 
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                          referrerPolicy="no-referrer"
                        />
                      </div>
                      <div className="flex-1 flex flex-col">
                        <div className="flex justify-between items-start mb-2">
                          <h3 className="font-bold uppercase tracking-tight text-sm leading-tight">{item.product.name}</h3>
                          <span className="font-light text-sm italic">${item.product.price}</span>
                        </div>
                        <p className="text-[10px] uppercase tracking-widest text-reserve-ink/40 mb-6 font-sans">
                          {item.product.vintage} &bull; {item.product.producer}
                        </p>
                        
                        <div className="mt-auto flex items-center justify-between">
                          <div className="flex items-center border border-reserve-border">
                            <button 
                              onClick={() => onUpdateQuantity(item.product.id, -1)}
                              className="p-2 hover:text-reserve-burgundy transition-colors"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-4 text-[10px] font-bold font-sans tracking-widest">{item.quantity}</span>
                            <button 
                              onClick={() => onUpdateQuantity(item.product.id, 1)}
                              className="p-2 hover:text-reserve-burgundy transition-colors"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>
                          <button 
                            onClick={() => onRemove(item.product.id)}
                            className="text-reserve-ink/20 hover:text-reserve-burgundy transition-colors"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="p-10 bg-reserve-sidebar border-t border-reserve-border">
              <div className="flex justify-between items-center mb-8">
                <span className="uppercase tracking-[0.3em] text-[10px] font-sans font-extrabold text-reserve-ink/40">Inventory Value</span>
                <span className="text-3xl font-light italic">${total.toFixed(2)}</span>
              </div>
              <p className="text-[10px] text-reserve-ink/40 mb-10 italic leading-relaxed">
                Concierge local delivery available within Fairfield County for orders exceeding $250.
              </p>
              <button 
                disabled={items.length === 0}
                className="w-full bg-reserve-ink text-reserve-paper py-5 uppercase tracking-[0.4em] text-[10px] font-sans font-bold hover:bg-reserve-burgundy transition-all flex items-center justify-center gap-3 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                Secure Allocation <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}

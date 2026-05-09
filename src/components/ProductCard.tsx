import React from 'react';
import { ShoppingBag, Eye } from 'lucide-react';
import { Product } from '../types';
import { motion } from 'motion/react';

interface ProductCardProps {
  product: Product;
  onAddToCart: (product: Product) => void;
}

const ProductCard: React.FC<ProductCardProps> = ({ product, onAddToCart }) => {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="group"
    >
      <div className="relative aspect-[3/4] overflow-hidden bg-reserve-sidebar mb-8 shadow-lg">
        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover grayscale-[0.2] transition-transform duration-1000 group-hover:scale-105"
          referrerPolicy="no-referrer"
        />
        
        <div className="absolute inset-0 bg-reserve-burgundy/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
        
        <button 
          className="absolute bottom-6 left-1/2 -translate-x-1/2 bg-reserve-paper text-reserve-ink px-6 py-3 text-[10px] uppercase tracking-[0.2em] font-sans font-bold opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 shadow-xl"
          onClick={() => onAddToCart(product)}
        >
          Add to Cellar
        </button>
      </div>

      <div className="flex flex-col items-center text-center px-4">
        <span className="text-[10px] uppercase tracking-[0.3em] text-reserve-ink/40 font-sans font-bold mb-3">
          {product.region}
        </span>
        <h3 className="text-xl font-bold uppercase tracking-tight mb-2 group-hover:text-reserve-burgundy transition-colors">
          {product.name}
        </h3>
        <p className="text-[12px] italic text-reserve-ink/60 mb-1">
          {product.vintage} &bull; {product.producer}
        </p>
        <span className="text-sm font-light text-reserve-burgundy italic">${product.price.toFixed(2)}</span>
      </div>
    </motion.div>
  );
};

export default ProductCard;

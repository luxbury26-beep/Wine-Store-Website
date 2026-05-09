import React from 'react';
import { motion } from 'motion/react';

interface CategoryFilterProps {
  activeCategory: string;
  onCategoryChange: (category: string) => void;
}

const categories = ['All', 'Red', 'White', 'Rosé', 'Sparkling', 'Spirits'];

export default function CategoryFilter({ activeCategory, onCategoryChange }: CategoryFilterProps) {
  return (
    <div className="flex flex-wrap justify-end gap-6 md:gap-10 px-6">
      {categories.map((category) => (
        <button
          key={category}
          onClick={() => onCategoryChange(category)}
          className={`relative py-1 text-[10px] uppercase tracking-[0.3em] font-sans font-bold transition-all duration-300 ${
            activeCategory === category ? 'text-reserve-burgundy' : 'text-reserve-ink/30 hover:text-reserve-ink'
          }`}
        >
          {category}
          {activeCategory === category && (
            <motion.div 
              layoutId="categoryLine"
              className="absolute -bottom-1 left-0 right-0 h-[1px] bg-reserve-gold" 
            />
          )}
        </button>
      ))}
    </div>
  );
}

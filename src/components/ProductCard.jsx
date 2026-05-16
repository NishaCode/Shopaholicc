import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

const ProductCard = ({ product }) => {
  const [isHovered, setIsHovered] = useState(false);
  const { addToCart } = useCart();

  const handleQuickAdd = (e) => {
    e.preventDefault();
    e.stopPropagation();
    // Default to first size and color for quick add
    addToCart(product, 1, product.sizes[0], product.colors[0]);
  };

  return (
    <motion.div 
      className="group relative flex flex-col"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5 }}
    >
      <Link to={`/product/${product.id}`} className="relative aspect-[3/4] bg-gray-100 overflow-hidden">
        {product.isNew && (
          <div className="absolute top-4 left-4 z-10 bg-white px-3 py-1 text-xs font-semibold tracking-wider">
            NEW
          </div>
        )}
        
        <button 
          className="absolute top-4 right-4 z-10 p-2 rounded-full bg-white/50 backdrop-blur-md opacity-0 group-hover:opacity-100 transition-opacity hover:bg-white"
          onClick={(e) => { e.preventDefault(); e.stopPropagation(); /* Add wishlist logic */ }}
        >
          <Heart className="w-4 h-4 text-primary" />
        </button>

        <img 
          src={product.image} 
          alt={product.name}
          className="w-full h-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />

        <div 
          className={`absolute bottom-0 left-0 w-full p-4 transition-transform duration-300 ${isHovered ? 'translate-y-0' : 'translate-y-full'}`}
        >
          <button 
            onClick={handleQuickAdd}
            className="w-full bg-white text-primary py-3 px-4 font-medium tracking-wide flex items-center justify-center gap-2 hover:bg-primary hover:text-white transition-colors"
          >
            <ShoppingBag className="w-4 h-4" />
            QUICK ADD
          </button>
        </div>
      </Link>

      <div className="mt-4 flex flex-col space-y-1">
        <div className="flex justify-between items-start">
          <Link to={`/product/${product.id}`}>
            <h3 className="font-medium text-primary hover:text-accent transition-colors">
              {product.name}
            </h3>
          </Link>
          <span className="font-serif">${product.price.toFixed(2)}</span>
        </div>
        <p className="text-sm text-gray-500">{product.category}</p>
        
        <div className="flex gap-1 pt-2">
          {product.colors.slice(0, 3).map((color, idx) => (
            <div 
              key={idx} 
              className="w-3 h-3 rounded-full border border-gray-300"
              style={{ backgroundColor: color.toLowerCase() === 'champagne' ? '#F7E7CE' : color.toLowerCase() }}
              title={color}
            />
          ))}
          {product.colors.length > 3 && (
            <span className="text-xs text-gray-500">+{product.colors.length - 3}</span>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default ProductCard;

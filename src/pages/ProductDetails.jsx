import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Minus, Plus, Heart, Share2, Ruler, Truck, RotateCcw } from 'lucide-react';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import ProductCard from '../components/ProductCard';

const ProductDetails = () => {
  const { id } = useParams();
  const { addToCart } = useCart();
  
  const product = products.find(p => p.id === id);
  const relatedProducts = products.filter(p => p.category === product?.category && p.id !== id).slice(0, 4);

  const [quantity, setQuantity] = useState(1);
  const [selectedSize, setSelectedSize] = useState(product?.sizes[0] || '');
  const [selectedColor, setSelectedColor] = useState(product?.colors[0] || '');
  const [activeTab, setActiveTab] = useState('details');

  // Reset state when product changes
  useEffect(() => {
    if (product) {
      setSelectedSize(product.sizes[0]);
      setSelectedColor(product.colors[0]);
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="pt-32 pb-20 text-center">
        <h2 className="text-2xl font-serif">Product not found</h2>
        <Link to="/shop" className="mt-4 inline-block underline">Return to Shop</Link>
      </div>
    );
  }

  const handleAddToCart = () => {
    addToCart(product, quantity, selectedSize, selectedColor);
  };

  return (
    <div className="pt-24 pb-20">
      <div className="container mx-auto px-6 md:px-12">
        {/* Breadcrumb */}
        <div className="flex text-sm text-gray-500 mb-8 space-x-2">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link to="/shop" className="hover:text-primary">Shop</Link>
          <span>/</span>
          <span className="text-primary">{product.name}</span>
        </div>

        <div className="flex flex-col lg:flex-row gap-12 lg:gap-20 mb-20">
          {/* Images */}
          <div className="lg:w-1/2">
            <div className="aspect-[3/4] bg-gray-100 overflow-hidden relative cursor-zoom-in">
              <img 
                src={product.image} 
                alt={product.name} 
                className="w-full h-full object-cover object-center"
              />
            </div>
            <div className="flex mt-4 gap-4">
              <div className="w-24 h-32 bg-gray-100 border border-primary cursor-pointer">
                <img src={product.image} className="w-full h-full object-cover opacity-100" />
              </div>
              {/* Additional dummy thumbnails could go here */}
            </div>
          </div>

          {/* Details */}
          <div className="lg:w-1/2 flex flex-col pt-4">
            <h1 className="font-serif text-3xl md:text-4xl mb-2">{product.name}</h1>
            <div className="text-xl font-serif mb-6">${product.price.toFixed(2)}</div>
            
            <p className="text-gray-600 mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Color Selection */}
            <div className="mb-6">
              <div className="flex justify-between mb-2">
                <span className="text-sm font-medium">Color: {selectedColor}</span>
              </div>
              <div className="flex gap-3">
                {product.colors.map(color => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color)}
                    className={`w-8 h-8 rounded-full border-2 focus:outline-none transition-all ${
                      selectedColor === color ? 'border-primary ring-2 ring-primary ring-offset-2' : 'border-gray-200'
                    }`}
                    style={{ backgroundColor: color.toLowerCase() === 'champagne' ? '#F7E7CE' : color.toLowerCase() }}
                    title={color}
                  />
                ))}
              </div>
            </div>

            {/* Size Selection */}
            <div className="mb-8">
              <div className="flex justify-between items-end mb-2">
                <span className="text-sm font-medium">Size: {selectedSize}</span>
                <button className="text-xs text-gray-500 flex items-center gap-1 hover:text-primary transition-colors">
                  <Ruler className="w-3 h-3" /> Size Guide
                </button>
              </div>
              <div className="flex flex-wrap gap-3">
                {product.sizes.map(size => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`w-14 h-10 border text-sm transition-colors ${
                      selectedSize === size 
                        ? 'border-primary bg-primary text-white' 
                        : 'border-gray-200 hover:border-gray-400 text-primary'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="flex gap-4 mb-8">
              <div className="flex items-center border border-gray-200 w-32 justify-between">
                <button 
                  className="p-3 text-gray-500 hover:text-primary transition-colors"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                >
                  <Minus className="w-4 h-4" />
                </button>
                <span className="text-center font-medium">{quantity}</span>
                <button 
                  className="p-3 text-gray-500 hover:text-primary transition-colors"
                  onClick={() => setQuantity(quantity + 1)}
                >
                  <Plus className="w-4 h-4" />
                </button>
              </div>
              <button 
                onClick={handleAddToCart}
                className="flex-1 bg-primary text-white font-medium tracking-widest uppercase hover:bg-black transition-colors"
              >
                Add to Cart
              </button>
              <button className="w-12 h-12 border border-gray-200 flex items-center justify-center hover:border-primary transition-colors">
                <Heart className="w-5 h-5 text-gray-600" />
              </button>
            </div>

            {/* Shipping & Returns */}
            <div className="border-t border-b border-gray-100 py-6 space-y-4 mb-8">
              <div className="flex items-start gap-4">
                <Truck className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium">Free Shipping</h4>
                  <p className="text-xs text-gray-500 mt-1">On orders over $150. Estimated delivery in 3-5 business days.</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <RotateCcw className="w-5 h-5 text-gray-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-sm font-medium">Free Returns</h4>
                  <p className="text-xs text-gray-500 mt-1">Return within 30 days for a full refund or exchange.</p>
                </div>
              </div>
            </div>

            {/* Accordion/Tabs */}
            <div>
              <div className="flex border-b border-gray-200 mb-4">
                <button 
                  className={`pb-2 mr-8 text-sm font-medium transition-colors ${activeTab === 'details' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-primary'}`}
                  onClick={() => setActiveTab('details')}
                >
                  Details
                </button>
                <button 
                  className={`pb-2 mr-8 text-sm font-medium transition-colors ${activeTab === 'care' ? 'border-b-2 border-primary text-primary' : 'text-gray-500 hover:text-primary'}`}
                  onClick={() => setActiveTab('care')}
                >
                  Care Details
                </button>
              </div>
              <div className="text-sm text-gray-600 leading-relaxed min-h-[100px]">
                {activeTab === 'details' && (
                  <ul className="list-disc pl-5 space-y-2">
                    <li>Premium materials sourced ethically</li>
                    <li>Designed in our Paris studio</li>
                    <li>Model is 5'9" and wears size S</li>
                    <li>Style code: {product.id}00X</li>
                  </ul>
                )}
                {activeTab === 'care' && (
                  <ul className="space-y-2">
                    <li>Dry clean only</li>
                    <li>Do not bleach</li>
                    <li>Iron on low heat</li>
                    <li>Store folded in a cool, dry place</li>
                  </ul>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div className="border-t border-gray-100 pt-16 mt-16">
            <h2 className="font-serif text-3xl mb-10 text-center">You May Also Like</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {relatedProducts.map(prod => (
                <ProductCard key={prod.id} product={prod} />
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ProductDetails;

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { products, categories } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Filter, SlidersHorizontal, ChevronDown } from 'lucide-react';

const Shop = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [sortBy, setSortBy] = useState('featured');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  // Filter products
  const filteredProducts = products.filter(product => {
    if (activeCategory === 'All') return true;
    return product.category === activeCategory;
  });

  // Sort products
  const sortedProducts = [...filteredProducts].sort((a, b) => {
    if (sortBy === 'price-low') return a.price - b.price;
    if (sortBy === 'price-high') return b.price - a.price;
    if (sortBy === 'newest') return (b.isNew === a.isNew) ? 0 : b.isNew ? 1 : -1;
    return 0; // featured
  });

  return (
    <div className="pt-24 pb-20">
      {/* Shop Header */}
      <div className="bg-gray-50 py-16 px-6 md:px-12 text-center mb-12">
        <h1 className="font-serif text-4xl md:text-5xl mb-4">All Collections</h1>
        <p className="text-gray-500 max-w-2xl mx-auto">
          Explore our complete range of premium clothing and accessories. Designed with purpose and crafted with care.
        </p>
      </div>

      <div className="container mx-auto px-6 md:px-12">
        {/* Controls Bar */}
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-10 pb-6 border-b border-gray-200 gap-4">
          <div className="flex items-center gap-4">
            <button 
              className="flex items-center gap-2 text-sm font-medium hover:text-accent transition-colors"
              onClick={() => setIsFilterOpen(!isFilterOpen)}
            >
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <span className="text-gray-400 text-sm hidden md:inline-block">
              Showing {sortedProducts.length} results
            </span>
          </div>

          <div className="flex items-center gap-2">
            <span className="text-sm text-gray-500">Sort by:</span>
            <div className="relative group">
              <select 
                className="appearance-none bg-transparent pr-8 py-1 text-sm font-medium focus:outline-none cursor-pointer"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Featured</option>
                <option value="newest">New Arrivals</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-0 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>
          </div>
        </div>

        <div className="flex flex-col lg:flex-row gap-12">
          {/* Sidebar Filters */}
          <motion.aside 
            className={`lg:w-64 flex-shrink-0 ${isFilterOpen ? 'block' : 'hidden lg:block'}`}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <div className="mb-8">
              <h3 className="font-serif text-lg border-b border-gray-200 pb-2 mb-4">Categories</h3>
              <ul className="space-y-3">
                <li>
                  <button 
                    className={`text-sm ${activeCategory === 'All' ? 'font-semibold text-primary' : 'text-gray-500 hover:text-primary'}`}
                    onClick={() => setActiveCategory('All')}
                  >
                    All Clothing
                  </button>
                </li>
                {categories.map((cat, idx) => (
                  <li key={idx}>
                    <button 
                      className={`text-sm ${activeCategory === cat.name ? 'font-semibold text-primary' : 'text-gray-500 hover:text-primary'}`}
                      onClick={() => setActiveCategory(cat.name)}
                    >
                      {cat.name}
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mb-8">
              <h3 className="font-serif text-lg border-b border-gray-200 pb-2 mb-4">Size</h3>
              <div className="flex flex-wrap gap-2">
                {['XS', 'S', 'M', 'L', 'XL'].map((size) => (
                  <button 
                    key={size}
                    className="w-10 h-10 flex items-center justify-center border border-gray-200 text-sm hover:border-primary transition-colors"
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </motion.aside>

          {/* Product Grid */}
          <div className="flex-1">
            <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-x-8 gap-y-12">
              {sortedProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
            
            {sortedProducts.length === 0 && (
              <div className="text-center py-20">
                <p className="text-xl text-gray-500">No products found matching your criteria.</p>
                <button 
                  onClick={() => setActiveCategory('All')}
                  className="mt-4 text-accent underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Shop;

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowRight, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import ProductCard from '../components/ProductCard';
import { products, categories } from '../data/products';

const Home = () => {
  const featuredProducts = products.slice(0, 4);

  return (
    <div className="w-full">
      {/* Hero Section */}
      <section className="relative h-screen min-h-[600px] w-full flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=2070&auto=format&fit=crop" 
            alt="Fashion Hero" 
            className="w-full h-full object-cover object-top"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto flex flex-col items-center">
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="text-sm md:text-base uppercase tracking-[0.3em] mb-4"
          >
            Spring / Summer 2026
          </motion.p>
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="font-serif text-5xl md:text-7xl lg:text-8xl font-bold mb-6 leading-tight"
          >
            Elegance <br/>
            <span className="italic font-light">&</span> Attitude
          </motion.h1>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
          >
            <Link 
              to="/shop" 
              className="inline-flex items-center gap-2 bg-white text-primary px-8 py-4 font-medium tracking-wider hover:bg-transparent hover:text-white hover:border-white border border-transparent transition-all duration-300"
            >
              EXPLORE COLLECTION <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-24 px-6 md:px-12 max-w-screen-2xl mx-auto">
        <div className="flex justify-between items-end mb-12">
          <div>
            <h2 className="font-serif text-3xl md:text-4xl">Shop by Category</h2>
            <p className="text-gray-500 mt-2">Discover our carefully curated collections.</p>
          </div>
          <Link to="/shop" className="hidden md:flex items-center gap-2 text-sm font-semibold tracking-wider hover:text-accent transition-colors uppercase">
            View All <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {categories.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
            >
              <Link to={`/shop?category=${category.name.toLowerCase()}`} className="group block relative overflow-hidden aspect-[4/5]">
                <div className="absolute inset-0 bg-black/20 group-hover:bg-black/40 transition-colors duration-500 z-10" />
                <img 
                  src={category.image} 
                  alt={category.name} 
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                />
                <div className="absolute bottom-8 left-8 z-20">
                  <h3 className="text-white font-serif text-2xl mb-2">{category.name}</h3>
                  <span className="text-white text-sm tracking-wider flex items-center gap-2 opacity-0 -translate-x-4 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-300">
                    Shop Now <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-24 px-6 md:px-12 bg-gray-50">
        <div className="max-w-screen-2xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="font-serif text-3xl md:text-4xl">Trending Now</h2>
            <p className="text-gray-500 mt-4 max-w-xl mx-auto">Pieces that are currently making waves in our community.</p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center mt-16">
            <Link 
              to="/shop" 
              className="inline-block border border-primary text-primary px-10 py-4 font-medium tracking-widest hover:bg-primary hover:text-white transition-colors duration-300 uppercase text-sm"
            >
              View All Products
            </Link>
          </div>
        </div>
      </section>

      {/* Promotional Banner */}
      <section className="relative py-32 px-6 md:px-12 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img 
            src="https://images.unsplash.com/photo-1445205170230-053b83016050?q=80&w=2071&auto=format&fit=crop" 
            alt="Collection Promo" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40" />
        </div>
        
        <div className="relative z-10 text-center text-white max-w-2xl bg-black/30 backdrop-blur-sm p-12 border border-white/20">
          <h2 className="font-serif text-4xl md:text-5xl mb-4">The Essentials Edit</h2>
          <p className="text-lg text-gray-200 mb-8 font-light">
            Build your foundational wardrobe with our meticulously crafted basics. Buy 2, get 15% off.
          </p>
          <Link 
            to="/shop" 
            className="bg-white text-primary px-8 py-4 font-medium tracking-wider hover:bg-transparent hover:text-white border hover:border-white transition-colors uppercase text-sm"
          >
            Shop The Edit
          </Link>
        </div>
      </section>

      {/* Social Proof */}
      <section className="py-24 px-6 md:px-12 max-w-screen-xl mx-auto text-center">
        <h2 className="font-serif text-3xl mb-16">Loved by Our Community</h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[1, 2, 3].map((i) => (
            <div key={i} className="p-8 bg-gray-50">
              <div className="flex justify-center text-accent mb-4">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} fill="currentColor" className="w-4 h-4" />)}
              </div>
              <p className="italic text-gray-600 mb-6">
                "The quality of these pieces is absolutely outstanding. They fit perfectly and I've received so many compliments."
              </p>
              <h4 className="font-medium font-serif">- Customer {i}</h4>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Home;

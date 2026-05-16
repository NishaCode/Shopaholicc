import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, User, Menu, X, Heart } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { cartCount, setIsCartOpen } = useCart();
  const location = useLocation();

  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navClass = `fixed w-full z-50 transition-all duration-300 ${
    isScrolled 
      ? 'glass py-4' 
      : `py-6 ${isHome ? 'bg-transparent text-white' : 'bg-white text-primary'}`
  }`;

  const textColorClass = isScrolled || !isHome ? 'text-primary' : 'text-white';
  const logoClass = `font-serif text-2xl tracking-widest font-bold ${textColorClass}`;
  const iconClass = `w-5 h-5 transition-colors hover:text-accent ${textColorClass}`;

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Shop', path: '/shop' },
    { name: 'Collections', path: '/shop?category=new' },
    { name: 'About', path: '/about' },
  ];

  return (
    <>
      <nav className={navClass}>
        <div className="container mx-auto px-6 md:px-12 flex justify-between items-center">
          
          {/* Mobile Menu Toggle */}
          <button 
            className="md:hidden"
            onClick={() => setIsMobileMenuOpen(true)}
          >
            <Menu className={iconClass} />
          </button>

          {/* Logo */}
          <Link to="/" className={logoClass}>
            SHOPAHOLIC
          </Link>

          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8">
            {navLinks.map((link) => (
              <Link 
                key={link.name} 
                to={link.path}
                className={`text-sm uppercase tracking-widest hover:text-accent transition-colors ${textColorClass} ${location.pathname === link.path ? 'font-semibold' : ''}`}
              >
                {link.name}
              </Link>
            ))}
          </div>

          {/* Icons */}
          <div className="flex items-center space-x-5">
            <button className="hidden md:block group"><Search className={iconClass} /></button>
            <Link to="/wishlist" className="hidden md:block group"><Heart className={iconClass} /></Link>
            <Link to="/account" className="hidden md:block group"><User className={iconClass} /></Link>
            <button 
              className="relative group"
              onClick={() => setIsCartOpen(true)}
            >
              <ShoppingBag className={iconClass} />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-accent text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 z-[60] md:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="absolute top-0 left-0 w-3/4 max-w-sm h-full bg-white text-primary p-8 flex flex-col shadow-2xl"
              onClick={e => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-12">
                <Link to="/" className="font-serif text-2xl font-bold tracking-widest" onClick={() => setIsMobileMenuOpen(false)}>
                  SHOPAHOLIC
                </Link>
                <button onClick={() => setIsMobileMenuOpen(false)}>
                  <X className="w-6 h-6 text-gray-500 hover:text-primary" />
                </button>
              </div>
              
              <div className="flex flex-col space-y-6">
                {navLinks.map((link) => (
                  <Link 
                    key={link.name} 
                    to={link.path}
                    className="text-lg uppercase tracking-widest hover:text-accent transition-colors"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    {link.name}
                  </Link>
                ))}
              </div>

              <div className="mt-auto border-t border-gray-100 pt-8 flex justify-around">
                <button><Search className="w-6 h-6 text-gray-600" /></button>
                <Link to="/wishlist"><Heart className="w-6 h-6 text-gray-600" /></Link>
                <Link to="/account"><User className="w-6 h-6 text-gray-600" /></Link>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;

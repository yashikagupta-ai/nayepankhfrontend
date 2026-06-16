import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Heart, ShieldAlert } from 'lucide-react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'About Us', href: '#about' },
    { name: 'Programs', href: '#programs' },
    { name: 'Impact Timeline', href: '#timeline' },
    { name: 'Testimonials', href: '#testimonials' },
    { name: 'Contact', href: '#contact' }
  ];

  return (
    <motion.nav 
      initial={{ y: -20, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="sticky top-0 z-50 bg-cream-100/80 backdrop-blur-md border-b border-cream-200/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex-shrink-0 flex items-center gap-2">
            <motion.div 
              whileHover={{ scale: 1.1, rotate: 10 }}
              className="p-2 bg-mint-500 rounded-xl text-white shadow-lg shadow-mint-500/20"
            >
              <Heart className="w-6 h-6 fill-current" />
            </motion.div>
            <span className="font-display font-bold text-xl tracking-tight text-charcoal">
              Naye<span className="text-mint-500 font-extrabold">Pankh</span>
              <span className="block text-[10px] text-cream-600 tracking-widest uppercase -mt-1 font-semibold">Foundation</span>
            </span>
          </div>

          {/* Desktop Navigation Links */}
          <div className="hidden md:flex items-center space-x-8">
            {navLinks.map((link) => (
              <a 
                key={link.name} 
                href={link.href}
                className="font-sans font-medium text-cream-800 hover:text-mint-500 transition-colors duration-300 relative group"
              >
                {link.name}
                <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-mint-500 transition-all duration-300 group-hover:w-full" />
              </a>
            ))}
          </div>

          {/* CTAs */}
          <div className="hidden md:flex items-center space-x-4">
            <a 
              href="#login" 
              className="px-5 py-2.5 font-sans font-semibold text-charcoal hover:text-mint-500 border border-cream-300 hover:border-mint-500 rounded-xl transition-all duration-300 bg-transparent text-sm"
            >
              Sign In
            </a>
            <a 
              href="#contact" 
              className="px-5 py-2.5 font-sans font-semibold text-white bg-mint-500 hover:bg-mint-600 rounded-xl shadow-lg shadow-mint-500/10 hover:shadow-mint-500/20 transition-all duration-300 hover:-translate-y-0.5 text-sm"
            >
              Join Us
            </a>
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="inline-flex items-center justify-center p-2 rounded-xl text-cream-800 hover:text-mint-500 hover:bg-cream-200/50 focus:outline-none transition-colors duration-300"
            >
              {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="md:hidden bg-cream-50 border-b border-cream-200 overflow-hidden"
          >
            <div className="px-2 pt-2 pb-4 space-y-1 sm:px-3">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className="block px-3 py-3 rounded-xl font-sans font-semibold text-cream-800 hover:text-mint-500 hover:bg-cream-100 transition-all duration-300"
                >
                  {link.name}
                </a>
              ))}
              <div className="grid grid-cols-2 gap-3 p-3 mt-4 border-t border-cream-200/50">
                <a
                  href="#login"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-3 font-sans font-semibold text-charcoal hover:text-mint-500 border border-cream-300 rounded-xl transition-all duration-300"
                >
                  Sign In
                </a>
                <a
                  href="#contact"
                  onClick={() => setIsOpen(false)}
                  className="w-full text-center py-3 font-sans font-semibold text-white bg-mint-500 hover:bg-mint-600 rounded-xl shadow-lg transition-all duration-300"
                >
                  Join Us
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

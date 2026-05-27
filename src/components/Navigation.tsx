'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMenu, FiX } from 'react-icons/fi';
import { useThemeStore } from '@/store/theme';

const Navigation = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const soundEnabled = useThemeStore((state) => state.soundEnabled);

  const navLinks = [
    { name: 'Portfolio', href: '#portfolio' },
    { name: 'About', href: '#about' },
    { name: 'Skills', href: '#skills' },
    { name: 'Contact', href: '#contact' },
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.5 }}
      className="sticky top-0 z-40 bg-codedex-bg/95 backdrop-blur border-b border-codedex-purple-light/20"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo - NS in gold with glow */}
          <motion.div
            whileHover={{ scale: 1.08 }}
            whileTap={{ scale: 0.95 }}
            className="text-lg font-black"
          >
            <span 
              className="bg-codedex-gold text-black px-4 py-2 rounded-lg font-pixel text-xs font-bold"
              style={{ boxShadow: '0 0 15px rgba(245, 197, 66, 0.4)' }}
            >
              NS
            </span>
          </motion.div>

          {/* Desktop Navigation - Pill-shaped nav links */}
          <div className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => (
              <motion.button
                key={link.name}
                onClick={() => handleNavClick(link.href)}
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 0 15px rgba(245, 197, 66, 0.3)'
                }}
                whileTap={{ scale: 0.95 }}
                className="px-4 py-2 text-sm font-bold text-white border border-codedex-gold/30 rounded-full hover:border-codedex-gold hover:text-codedex-gold transition-all font-clean"
              >
                {link.name}
              </motion.button>
            ))}
          </div>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 md:hidden">
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="px-3 py-2 text-codedex-gold"
            >
              {mobileMenuOpen ? <FiX size={24} /> : <FiMenu size={24} />}
            </motion.button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden pb-4 border-t border-codedex-purple-light/20"
          >
            {navLinks.map((link, index) => (
              <motion.button
                key={link.name}
                initial={{ x: -20, opacity: 0 }}
                animate={{ x: 0, opacity: 1 }}
                transition={{ delay: index * 0.1 }}
                onClick={() => handleNavClick(link.href)}
                className="block w-full text-left px-4 py-3 text-white font-bold hover:text-codedex-gold hover:bg-codedex-purple-dark/20 transition-all font-clean"
              >
                {link.name}
              </motion.button>
            ))}
          </motion.div>
        )}
      </div>
    </motion.nav>
  );
};

export default Navigation;

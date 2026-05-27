'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FiArrowDown, FiPlay } from 'react-icons/fi';

const Hero = () => {
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  const handleScroll = () => {
    const element = document.querySelector('#portfolio');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="relative bg-codedex-bg overflow-hidden py-24 md:py-32">
      {/* Animated grid pattern background */}
      <div className="absolute inset-0 grid-pattern pointer-events-none" />
      
      {/* Glow background effect */}
      <div className="absolute top-32 left-1/2 transform -translate-x-1/2 w-96 h-96 bg-gradient-to-r from-codedex-purple-dark to-codedex-purple-light opacity-20 blur-3xl pointer-events-none" />
      
      {/* Content */}
      <div className="relative z-10 w-full px-4 sm:px-6 lg:px-8 min-h-screen flex items-center justify-center py-16 md:py-24">
        <div className="flex flex-col lg:flex-row gap-16 items-center justify-between w-full mx-auto">
          {/* Left Column - Content */}
          <motion.div
            className="flex-1 w-full max-w-2xl"
            initial="hidden"
            animate="visible"
            variants={{
              visible: {
                transition: {
                  staggerChildren: 0.2,
                  delayChildren: 0.1,
                },
              },
            }}
          >
            {/* Main Headline - Gradient text */}
            <motion.h1 
              variants={itemVariants}
              className="text-5xl md:text-6xl lg:text-7xl font-black mb-8 heading-gradient heading-pixel"
              style={{ lineHeight: '1.3', letterSpacing: '0.05em' }}
            >
              I TURN RAW FOOTAGE INTO SCROLL-STOPPING VIDEOS
            </motion.h1>

            {/* Subheadline */}
            <motion.p 
              variants={itemVariants}
              className="text-lg md:text-xl text-white/80 font-clean mb-12 leading-relaxed"
            >
              Freelance Video Editor | Short-form Content | Typography Edits | Social Media Videos | Motion Graphics
            </motion.p>

            {/* CTA Button - Golden glow */}
            <motion.button
              variants={itemVariants}
              whileHover={{ scale: 1.05, y: -4 }}
              whileTap={{ scale: 0.95 }}
              onClick={handleScroll}
              className="nintendo-btn btn-primary mb-16 inline-block px-8 py-4 text-base font-bold"
              style={{fontFamily: "'Press Start 2P', cursive", fontSize: '12px'}}
            >
              VIEW MY WORK
            </motion.button>

            {/* Stats Cards */}
            <motion.div
              variants={itemVariants}
              className="grid grid-cols-3 gap-4 md:gap-6"
            >
              {[
                { number: '50+', label: 'Projects' },
                { number: '4.9', label: 'Rating ⭐' },
                { number: '2', label: 'Days Turnaround' },
              ].map((stat, i) => (
                <motion.div
                  key={i}
                  whileHover={{ y: -6, scale: 1.05 }}
                  className="dark-card p-4 md:p-6 text-center"
                >
                  <p 
                    className="text-2xl md:text-3xl font-black text-codedex-gold mb-2 heading-pixel"
                  >
                    {stat.number}
                  </p>
                  <p className="text-xs md:text-sm font-semibold text-white/70">{stat.label}</p>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Column - Video Preview with glow */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex-shrink-0 w-full lg:w-auto flex justify-center items-center"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="relative"
            >
              {/* Outer glow */}
              <div className="absolute inset-0 bg-gradient-to-r from-codedex-gold to-codedex-purple-light opacity-30 blur-2xl rounded-xl pointer-events-none" />
              
              {/* Video frame */}
              <div className="relative w-72 h-80 bg-gradient-to-br from-codedex-card-bg to-codedex-purple-dark/20 border border-codedex-gold/30 rounded-xl overflow-hidden shadow-2xl">
                {/* Border accent */}
                <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-codedex-gold to-transparent" />
                
                {/* Screen content */}
                <div className="absolute inset-0 flex items-center justify-center bg-gradient-to-br from-codedex-purple-dark/30 to-codedex-bg/30">
                  {/* Play Button */}
                  <motion.div
                    animate={{ scale: [1, 1.15, 1] }}
                    transition={{ duration: 2.5, repeat: Infinity }}
                    className="w-24 h-24 bg-gradient-to-r from-codedex-gold to-codedex-gold/80 rounded-full flex items-center justify-center border-3 border-white/20 shadow-lg"
                    style={{ boxShadow: '0 0 30px rgba(245, 197, 66, 0.4)' }}
                  >
                    <FiPlay size={48} className="text-black ml-2" />
                  </motion.div>
                </div>
              </div>
            </motion.div>
          </motion.div>
        </div>

        {/* Scroll Indicator */}
        <motion.button
          onClick={handleScroll}
          className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-codedex-gold"
          animate={{ y: [0, 10, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          <FiArrowDown
            size={32}
            className="text-codedex-gold"
          />
        </motion.button>
      </div>
    </div>
  );
};

export default Hero;

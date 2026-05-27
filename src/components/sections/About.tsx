'use client';

import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  const highlights = [
    'Freelance Video Editor',
    'Specialized in Typography-Based Editing',
    'Expert in Social Media Content',
    'Voiceover Synced Edits',
    'Fast Delivery (24-48 hours)',
    'Client-Focused Workflow',
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, x: -20 },
    visible: {
      opacity: 1,
      x: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="about"
      className="relative py-32 md:py-40 bg-gradient-to-r from-codedex-purple-dark to-codedex-purple-light"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="relative"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="heading-pixel text-codedex-gold mb-8 text-5xl md:text-6xl" style={{ letterSpacing: '0.1em' }}>
              ABOUT ME
            </h2>

            <p className="text-white mb-6 leading-relaxed text-lg font-clean">
              I'm a passionate freelance video editor dedicated to transforming raw
              footage into captivating content that resonates with audiences. With a
              focus on quality, creativity, and client satisfaction, I bring your
              vision to life through professional editing techniques.
            </p>

            <p className="text-white/80 mb-8 leading-relaxed text-base font-clean">
              Whether you need snappy social media videos, engaging short-form content,
              or complex motion graphics work, I deliver premium results with quick
              turnaround times.
            </p>

            {/* Highlights */}
            <motion.div
              variants={containerVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="space-y-4"
            >
              {highlights.map((highlight, index) => (
                <motion.div
                  key={index}
                  variants={itemVariants}
                  className="flex items-center gap-3"
                >
                  <div className="flex-shrink-0 w-6 h-6 rounded bg-codedex-gold flex items-center justify-center">
                    <span className="text-codedex-bg font-black text-sm heading-pixel">✓</span>
                  </div>
                  <span className="text-white font-semibold font-clean">
                    {highlight}
                  </span>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>

          {/* Right Visual - Image with glow */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            viewport={{ once: true }}
            className="flex justify-center"
          >
            <motion.div
              animate={{ y: [0, -15, 0] }}
              transition={{ duration: 5, repeat: Infinity }}
              className="relative"
            >
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-codedex-gold to-codedex-purple-dark opacity-30 blur-2xl rounded-2xl" />
              
              {/* Image frame with dark border */}
              <div className="relative w-72 h-96 bg-gradient-to-br from-codedex-card-bg to-codedex-bg border-2 border-codedex-gold/30 rounded-2xl overflow-hidden shadow-2xl"
                style={{ boxShadow: '0 0 30px rgba(245, 197, 66, 0.2)' }}
              >
                <img
                  src="/WhatsApp Image 2026-05-26 at 10.09.26 PM.jpeg"
                  alt="About Me"
                  className="w-full h-full object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        </div>
        </motion.div>
      </div>
    </section>
  );
};

export default About;

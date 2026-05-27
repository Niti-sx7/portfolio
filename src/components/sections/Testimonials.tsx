'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { testimonialData } from '@/data/portfolio';
import Image from 'next/image';

const Testimonials = () => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.9 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="testimonials"
      className="relative py-20 section-navy"
    >
      <div className="w-full max-w-full mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <h2 className="heading-lg heading-pixel text-nintendo-yellow mb-4">
            CLIENT LOVE
          </h2>
          <p className="text-lg text-gray-200">
            What my clients say about working with me
          </p>
        </motion.div>

        {/* Testimonials Grid */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
        >
          {testimonialData.map((testimonial) => (
            <motion.div
              key={testimonial.id}
              variants={itemVariants}
              whileHover={{ y: -8 }}
              className="p-6 bg-white text-nintendo-navy border-4 border-nintendo-navy"
              style={{boxShadow: '4px 4px 0px rgba(255, 215, 0, 0.3)'}}
            >
              {/* Stars */}
              <div className="flex gap-1 mb-4">
                {[...Array(testimonial.rating)].map((_, i) => (
                  <span key={i} className="text-xl">⭐</span>
                ))}
              </div>

              {/* Testimonial Text */}
              <p className="mb-6 italic leading-relaxed font-clean">
                "{testimonial.text}"
              </p>

              {/* Avatar & Info */}
              <div className="flex items-center gap-3">
                <img
                  src={testimonial.avatar}
                  alt={testimonial.name}
                  className="w-12 h-12 rounded-full border-2 border-nintendo-navy"
                />
                <div>
                  <p className="font-bold text-nintendo-navy">
                    {testimonial.name}
                  </p>
                  <p className="text-xs text-gray-600">
                    {testimonial.role}
                  </p>
                  <p className="text-xs font-bold text-nintendo-blue">
                    {testimonial.company}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <p className="text-lg text-gray-200 mb-6 font-clean">
            READY TO BECOME MY NEXT SUCCESS STORY?
          </p>
          <motion.button
            whileHover={{ scale: 1.05, y: -4 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.querySelector('#contact')?.scrollIntoView({ behavior: 'smooth' })}
            className="nintendo-btn btn-primary text-lg"
            style={{fontFamily: "'Press Start 2P', cursive", fontSize: '12px'}}
          >
            LET'S WORK
          </motion.button>
        </motion.div>
      </div>
    </section>
  );
};

export default Testimonials;

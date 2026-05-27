'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { portfolioData } from '@/data/portfolio';
import { PortfolioCard } from '@/components/portfolio/PortfolioCard';
import { VideoModal } from '@/components/portfolio/VideoModal';

const Portfolio = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedVideo, setSelectedVideo] = useState<any>(null);

  const categories = [
    { id: 'all', label: 'All Work' },
    { id: 'reels', label: 'Reels' },
    { id: 'short-form', label: 'Short-form' },
    { id: 'typography', label: 'Typography' },
    { id: 'promotional', label: 'Promotional' },
    { id: 'motion-graphics', label: 'Motion Graphics' },
  ];

  const filteredPortfolio =
    selectedCategory === 'all'
      ? portfolioData
      : portfolioData.filter(
          (item) => item.category === selectedCategory
        );

  return (
    <section
      id="portfolio"
      className="relative py-32 md:py-40 section-dark"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-6xl font-black mb-4 heading-gradient heading-pixel">
            MY PORTFOLIO
          </h2>
          <p className="text-lg md:text-xl text-white/70 font-clean">
            Explore my latest video editing projects
          </p>
        </motion.div>

        {/* Category Filter - Pill buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex flex-wrap gap-3 justify-center mb-16"
        >
          {categories.map((category) => (
            <motion.button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`px-6 py-2 rounded-full font-bold text-sm heading-pixel transition-all ${
                selectedCategory === category.id
                  ? 'bg-codedex-gold text-black shadow-lg shadow-codedex-gold/50'
                  : 'border border-codedex-gold/50 text-codedex-gold hover:border-codedex-gold hover:shadow-lg hover:shadow-codedex-gold/30'
              }`}
            >
              {category.label.toUpperCase()}
            </motion.button>
          ))}
        </motion.div>

        {/* Portfolio Grid */}
        <motion.div
          layout
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            hidden: { opacity: 0 },
            visible: {
              opacity: 1,
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
              },
            },
          }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl mx-auto"
        >
          <AnimatePresence mode="wait">
            {filteredPortfolio.map((item, index) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
                onClick={() => setSelectedVideo(item)}
                className="cursor-pointer"
              >
                <PortfolioCard item={item} />
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Video Modal */}
        <AnimatePresence>
          {selectedVideo && (
            <VideoModal 
              item={selectedVideo} 
              onClose={() => setSelectedVideo(null)} 
            />
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};

export default Portfolio;

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiPlay } from 'react-icons/fi';
import { PortfolioItem } from '@/data/portfolio';

interface PortfolioCardProps {
  item: PortfolioItem;
}

export const PortfolioCard = ({ item }: PortfolioCardProps) => {
  const isLocalVideo = item.videoUrl.startsWith('/videos/');

  const categoryColors: Record<string, string> = {
    'reels': '#f5a623',
    'short-form': '#f5c542',
    'typography': '#6b21a8',
    'promotional': '#2d1b69',
    'motion-graphics': '#f5a623',
  };

  const bgColor = categoryColors[item.category] || '#f5c542';

  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 20 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.6 },
        },
      }}
      whileHover={{ y: -8 }}
      whileTap={{ scale: 0.98 }}
      className="group cursor-pointer relative w-full h-96 flex flex-col overflow-hidden"
    >
      {/* Outer glow container */}
      <div className="absolute -inset-1 rounded-xl opacity-0 group-hover:opacity-100 transition duration-300"
        style={{ 
          background: `radial-gradient(circle, ${bgColor}40, transparent)`,
          zIndex: -1
        }}
      />

      {/* Main card */}
      <div className="relative w-full h-full bg-gradient-to-br from-codedex-card-bg to-codedex-bg border border-codedex-purple-light/30 rounded-xl overflow-hidden">
        
        {/* Pixel-art colored tag/banner at top */}
        <div 
          className="absolute top-0 left-0 right-0 h-2 z-10 heading-pixel"
          style={{ backgroundColor: bgColor }}
        />
        
        {/* Category badge */}
        <div 
          className="absolute top-4 left-4 px-3 py-1 rounded text-xs font-bold z-10 heading-pixel"
          style={{ backgroundColor: bgColor, color: '#0a0a0f' }}
        >
          {item.category.replace('-', ' ').toUpperCase()}
        </div>

        {/* Video Background */}
        <div className="relative w-full h-full bg-black/40">
          {isLocalVideo ? (
            <video
              src={item.videoUrl}
              autoPlay
              loop
              muted
              className="w-full h-full object-cover"
            />
          ) : item.thumbnail ? (
            <img
              src={item.thumbnail}
              alt={item.title}
              className="w-full h-full object-cover"
            />
          ) : (
            // Placeholder for missing videos
            <div className="w-full h-full bg-gradient-to-br from-codedex-purple-dark to-codedex-card-bg flex flex-col items-center justify-center p-6">
              <FiPlay size={48} className="text-codedex-gold mb-4" />
              <p className="text-codedex-gold font-bold text-center px-4 text-xs heading-pixel leading-tight">
                {item.title}
              </p>
              <p className="text-codedex-gold/60 text-center px-4 text-xs mt-2 font-clean">
                {item.category.replace('-', ' ')}
              </p>
            </div>
          )}

          {/* Hover overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            whileHover={{ opacity: 1 }}
            className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex flex-col justify-end p-6"
          >
            {/* Play button */}
            <motion.div
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-12 h-12 rounded-full flex items-center justify-center mb-4"
              style={{ 
                backgroundColor: bgColor,
                boxShadow: `0 0 15px ${bgColor}60`
              }}
            >
              <FiPlay size={24} style={{ color: '#0a0a0f' }} />
            </motion.div>

            {/* Text Content */}
            <h3 className="text-white font-bold mb-2 heading-pixel text-sm">
              {item.title}
            </h3>
            <p className="text-gray-300 text-xs font-clean">
              {item.description}
            </p>
          </motion.div>
        </div>
      </div>
    </motion.div>
  );
};

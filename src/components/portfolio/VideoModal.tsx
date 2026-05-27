'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiX, FiVolume2, FiVolumeX } from 'react-icons/fi';
import { PortfolioItem } from '@/data/portfolio';

interface VideoModalProps {
  item: PortfolioItem;
  onClose: () => void;
}

export const VideoModal = ({ item, onClose }: VideoModalProps) => {
  const isLocalVideo = item.videoUrl.startsWith('/videos/');
  const [isMuted, setIsMuted] = useState(false);
  const videoRef = React.useRef<HTMLVideoElement>(null);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, []);

  const toggleMute = () => {
    if (videoRef.current) {
      videoRef.current.muted = !videoRef.current.muted;
      setIsMuted(!isMuted);
    }
  };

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
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-md"
      onClick={onClose}
    >
      <motion.div
        initial={{ scale: 0.9, y: 20 }}
        animate={{ scale: 1, y: 0 }}
        exit={{ scale: 0.9, y: 20 }}
        className="relative w-full max-w-4xl max-h-[90vh] bg-codedex-card-bg rounded-xl overflow-hidden border border-codedex-gold/30"
        style={{ boxShadow: '0 0 30px rgba(245, 197, 66, 0.2)' }}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={onClose}
          className="absolute top-4 right-4 z-10 p-2 bg-codedex-gold text-codedex-bg rounded-lg shadow-lg hover:shadow-xl transition-all"
          style={{ boxShadow: '0 0 15px rgba(245, 197, 66, 0.4)' }}
        >
          <FiX size={24} />
        </motion.button>

        {/* Mute Button */}
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={toggleMute}
          className="absolute top-4 left-4 z-10 p-2 border border-codedex-gold/50 text-codedex-gold rounded-lg hover:bg-codedex-gold/10 transition-all"
          style={{ boxShadow: '0 0 10px rgba(245, 197, 66, 0.2)' }}
        >
          {isMuted ? <FiVolumeX size={24} /> : <FiVolume2 size={24} />}
        </motion.button>

        {/* Video Container */}
        <div className="relative w-full pb-[56.25%] bg-black">
          {isLocalVideo ? (
            <video
              ref={videoRef}
              src={item.videoUrl}
              autoPlay
              loop
              muted
              className="absolute top-0 left-0 w-full h-full border-none"
              title={item.title}
            />
          ) : (
            <iframe
              src={item.videoUrl}
              className="absolute top-0 left-0 w-full h-full border-none"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              title={item.title}
            />
          )}
        </div>

        {/* Video Info */}
        <div className="p-6 bg-gradient-to-r from-codedex-card-bg to-codedex-purple-dark/30">
          <h3 className="text-2xl font-bold text-codedex-gold mb-2 heading-pixel">{item.title}</h3>
          <p className="text-white/70 font-clean mb-4">{item.description}</p>
          <div 
            className="inline-block px-4 py-2 rounded-lg text-sm font-bold heading-pixel text-codedex-bg"
            style={{ backgroundColor: bgColor }}
          >
            {item.category.replace('-', ' ').toUpperCase()}
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

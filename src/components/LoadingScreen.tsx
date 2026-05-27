'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';

interface LoadingScreenProps {
  isLoading: boolean;
}

export const LoadingScreen = ({ isLoading }: LoadingScreenProps) => {
  const [displayText, setDisplayText] = useState('');
  const messages = [
    'Rendering frames...',
    'Syncing audio...',
    'Adding effects...',
    'Exporting video...',
  ];

  useEffect(() => {
    if (!isLoading) return;

    let messageIndex = 0;
    const timer = setInterval(() => {
      setDisplayText(messages[messageIndex % messages.length]);
      messageIndex++;
    }, 600);

    return () => clearInterval(timer);
  }, [isLoading]);

  if (!isLoading) return null;

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.3 }}
      className="loading-screen"
    >
      <div className="text-center">
        {/* Game Boy Style Container */}
        <motion.div
          initial={{ scale: 0.8 }}
          animate={{ scale: 1 }}
          transition={{ duration: 0.5 }}
          className="game-boy-container mb-8"
        >
          <div className="game-boy-screen">
            <motion.div
              className="w-full h-full flex items-center justify-center text-4xl font-black"
              animate={{ opacity: [1, 0.5, 1] }}
              transition={{ duration: 1, repeat: Infinity }}
            >
              <span className="text-nintendo-blue">▸▪▸▪</span>
            </motion.div>
          </div>

          {/* Buttons */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex gap-4">
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: Infinity }}
              className="w-8 h-8 rounded-full bg-nintendo-red"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, delay: 0.1 }}
              className="w-8 h-8 rounded-full bg-nintendo-yellow"
            />
            <motion.div
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ duration: 0.5, repeat: Infinity, delay: 0.2 }}
              className="w-8 h-8 rounded-full bg-nintendo-blue"
            />
          </div>
        </motion.div>

        {/* Loading Text */}
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="text-3xl font-black text-gray-900 dark:text-white mb-4"
        >
          <span className="text-nintendo-yellow">VIDEO</span>
          <span className="text-nintendo-blue ml-2">EDIT</span>
        </motion.h2>

        {/* Status Message */}
        <motion.p
          key={displayText}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
          className="text-lg text-gray-600 dark:text-gray-300 font-gaming mb-8"
        >
          {displayText}
        </motion.p>

        {/* Progress Bar */}
        <div className="w-48 h-2 bg-gray-300 dark:bg-gray-700 rounded-full overflow-hidden mx-auto">
          <motion.div
            animate={{ scaleX: [0, 1, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            style={{ originX: 0 }}
            className="h-full bg-gradient-to-r from-nintendo-yellow to-nintendo-blue"
          />
        </div>

        {/* Decorative Elements */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
          className="mt-8 text-4xl"
        >
          🎮
        </motion.div>
      </div>
    </motion.div>
  );
};

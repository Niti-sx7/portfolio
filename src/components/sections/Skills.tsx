'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { skillsData } from '@/data/portfolio';

const Skills = () => {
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
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6 },
    },
  };

  return (
    <section
      id="skills"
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
            MY SKILLS
          </h2>
          <p className="text-lg md:text-xl text-white/70 font-clean">
            Professional expertise across video editing and content creation
          </p>
        </motion.div>

        {/* Skills Grid - 2 Column with dark cards */}
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto"
        >
          {skillsData.map((skill, index) => (
            <motion.div
              key={index}
              variants={itemVariants}
              whileHover={{ y: -8, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="dark-card p-8 cursor-pointer group"
            >
              {/* Skill Name */}
              <h3 className="text-lg font-bold text-codedex-gold mb-6 heading-pixel">
                {skill.name}
              </h3>

              {/* Progress Bar - Gradient gold-to-orange */}
              <div className="h-3 bg-codedex-card-bg rounded-full overflow-hidden border border-codedex-purple-light/30">
                <motion.div
                  initial={{ width: 0 }}
                  whileInView={{ width: `${skill.level}%` }}
                  transition={{ duration: 1, delay: 0.2 }}
                  viewport={{ once: true }}
                  className="progress-bar-gradient h-full rounded-full"
                  style={{ 
                    boxShadow: `0 0 10px rgba(245, 197, 66, 0.4)`
                  }}
                />
              </div>

              {/* Level Percentage */}
              <p className="text-sm font-bold text-codedex-gold mt-4">
                {skill.level}%
              </p>
            </motion.div>
          ))}
        </motion.div>

        {/* Additional Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
          viewport={{ once: true }}
          className="dark-card p-8 mt-16 max-w-2xl mx-auto text-center"
        >
          <p className="text-lg text-white font-clean">
            💡 <span className="font-bold text-codedex-gold">Pro Tip:</span> I'm constantly learning new tools and techniques to stay ahead of industry trends. Let me know about specific software or styles you need!
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Skills;

'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiInstagram } from 'react-icons/fi';

const Footer = () => {
  return (
    <footer className="section-dark border-t border-codedex-purple-light/30 text-white py-12">
      <div className="w-full px-4 sm:px-6 lg:px-8 mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          viewport={{ once: true }}
          className="text-center"
        >
          <div className="mb-6">
            <span className="heading-pixel text-codedex-gold text-2xl">
              NS
            </span>
            <span className="ml-2 font-clean text-white/60 text-lg">VIDEO EDITING</span>
          </div>
          <p className="text-white/60 mb-6 font-clean">
            Premium video editing for freelancers and content creators
          </p>

          {/* Social Links */}
          <div className="flex justify-center gap-6 mb-8 flex-wrap">
            {/* Email Link */}
            <motion.a
              href="mailto:nitinsx7@gmail.com"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 bg-codedex-gold text-codedex-bg rounded-lg border border-codedex-gold font-bold hover:shadow-lg transition-all"
              style={{ boxShadow: '0 0 15px rgba(245, 197, 66, 0.2)' }}
              aria-label="Send email"
            >
              <FiMail size={18} />
              <span className="hidden sm:inline text-sm font-clean">Email</span>
            </motion.a>

            {/* Instagram Link */}
            <motion.a
              href="https://www.instagram.com/notsanitin/"
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.95 }}
              className="flex items-center gap-2 px-4 py-2 border border-codedex-gold/50 text-codedex-gold rounded-lg hover:border-codedex-gold hover:bg-codedex-gold/10 transition-all"
              aria-label="Visit Instagram"
            >
              <FiInstagram size={18} />
              <span className="hidden sm:inline text-sm font-clean">Instagram</span>
            </motion.a>
          </div>

          <p className="text-white/40 text-sm font-clean">
            © {new Date().getFullYear()} Nitin Sharma. All rights reserved.
          </p>
        </motion.div>

        {/* Scroll to Top Button */}
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="mt-8 mx-auto block nintendo-btn btn-primary"
          style={{fontFamily: "'Press Start 2P', cursive", fontSize: '10px'}}
        >
          ↑ BACK TO TOP
        </motion.button>
      </div>
    </footer>
  );
};

export default Footer;

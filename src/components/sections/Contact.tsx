'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiCheckCircle } from 'react-icons/fi';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const emailAddress = 'nitinsx7@gmail.com'; // Contact email

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.name && formData.email && formData.message) {
      const subject = `Contact from ${formData.name}`;
      const body = `Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`;
      window.location.href = `mailto:${emailAddress}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
      setSubmitted(true);
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => setSubmitted(false), 3000);
    }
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
      id="contact"
      className="relative py-32 md:py-40 section-dark"
    >
      <div className="w-full px-4 sm:px-6 lg:px-8 mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <h2 className="heading-pixel text-5xl md:text-6xl font-black mb-6 heading-gradient">
            PRESS START TO CONNECT
          </h2>
          <p className="text-lg text-white/70 font-clean">
            Ready to elevate your video content? Get in touch with me today.
          </p>
        </motion.div>

        {/* Contact Form */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: {
              transition: {
                staggerChildren: 0.1,
                delayChildren: 0.2,
              },
            },
          }}
          className="max-w-2xl mx-auto dark-card p-10 md:p-12 relative"
        >
          {/* Animated background gradient */}
          <motion.div
            animate={{
              background: [
                'linear-gradient(45deg, rgba(245, 197, 66, 0.05), transparent)',
                'linear-gradient(45deg, transparent, rgba(245, 197, 66, 0.05))',
                'linear-gradient(45deg, rgba(245, 197, 66, 0.05), transparent)',
              ],
            }}
            transition={{ duration: 4, repeat: Infinity }}
            className="absolute inset-0 rounded-lg pointer-events-none"
          />
          
          <div className="relative z-10">
            <form onSubmit={handleSubmit} className="space-y-6">
              {/* Name Input */}
              <motion.div variants={itemVariants}>
                <label className="block text-codedex-gold font-bold mb-3 heading-pixel text-xs">
                  YOUR NAME
                </label>
                <input
                  type="text"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Enter your name"
                  className="w-full px-4 py-3 bg-codedex-card-bg border border-codedex-purple-light/30 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-codedex-gold transition-all font-clean"
                  required
                />
              </motion.div>

              {/* Email Input */}
              <motion.div variants={itemVariants}>
                <label className="block text-codedex-gold font-bold mb-3 heading-pixel text-xs">
                  YOUR EMAIL
                </label>
                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="your.email@example.com"
                  className="w-full px-4 py-3 bg-codedex-card-bg border border-codedex-purple-light/30 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-codedex-gold transition-all font-clean"
                  required
                />
              </motion.div>

              {/* Message Textarea */}
              <motion.div variants={itemVariants}>
                <label className="block text-codedex-gold font-bold mb-3 heading-pixel text-xs">
                  YOUR MESSAGE
                </label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  placeholder="Tell me about your project..."
                  rows={5}
                  className="w-full px-4 py-3 bg-codedex-card-bg border border-codedex-purple-light/30 rounded-lg text-white placeholder-white/40 focus:outline-none focus:border-codedex-gold transition-all font-clean resize-none"
                  required
                />
              </motion.div>

              {/* Submit Button */}
              <motion.div variants={itemVariants} className="pt-4">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  type="submit"
                  className="w-full nintendo-btn btn-primary flex items-center justify-center gap-3 py-4 text-base heading-pixel"
                  style={{fontFamily: "'Press Start 2P', cursive", fontSize: '12px'}}
                >
                  {submitted ? (
                    <>
                      <FiCheckCircle size={20} />
                      MESSAGE SENT!
                    </>
                  ) : (
                    <>
                      <FiMail size={20} />
                      SEND MESSAGE
                    </>
                  )}
                </motion.button>
              </motion.div>
            </form>
          </div>
        </motion.div>

        {/* Contact Info */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.4 }}
          viewport={{ once: true }}
          className="mt-12 text-center"
        >
          <p className="text-white/60 font-clean text-sm">
            Or reach out directly: <a href={`mailto:${emailAddress}`} className="text-codedex-gold hover:text-codedex-gold/80 transition-colors font-semibold">
              {emailAddress}
            </a>
          </p>
        </motion.div>
      </div>
    </section>
  );
};

export default Contact;

'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence } from 'framer-motion';
import Navigation from '@/components/Navigation';
import { LoadingScreen } from '@/components/LoadingScreen';
import Hero from '@/components/sections/Hero';
import Portfolio from '@/components/sections/Portfolio';
import About from '@/components/sections/About';
import Skills from '@/components/sections/Skills';
import Contact from '@/components/sections/Contact';
import Footer from '@/components/sections/Footer';

export default function Home() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Simulate loading time
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 2000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <>
      <AnimatePresence>
        {isLoading && <LoadingScreen isLoading={isLoading} />}
      </AnimatePresence>

      <div className="min-h-screen bg-nintendo-white dark:bg-nintendo-darkgray dark:text-white">
        <Navigation />
        <Hero />
        <Portfolio />
        <About />
        <Skills />
        <Contact />
        <Footer />
      </div>
    </>
  );
}

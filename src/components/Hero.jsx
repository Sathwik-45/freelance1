import React from 'react';
import { motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { restaurantData } from '../data/restaurantData';

const Hero = () => {
  return (
    <section id="home" className="relative h-screen flex items-center justify-center bg-hero-pattern bg-cover bg-center overflow-hidden">
      <div className="text-center z-10 px-6">
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-luxury-gold uppercase tracking-[0.3em] font-medium mb-4"
        >
          {restaurantData.type}
        </motion.p>
        
        <motion.h1 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="text-6xl md:text-8xl font-bold mb-6"
        >
          {restaurantData.name}
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="text-lg md:text-xl text-gray-300 max-w-2xl mx-auto mb-10 italic"
        >
          "{restaurantData.tagline}"
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-4 justify-center"
        >
          <a href="#menu" className="bg-white text-black px-10 py-4 rounded-full font-bold hover:bg-luxury-gold transition-all duration-300 shadow-xl">
            Explore Menu
          </a>
          <a href={`https://wa.me/${restaurantData.whatsapp}`} target="_blank" rel="noreferrer" className="border-2 border-white px-10 py-4 rounded-full font-bold hover:bg-white hover:text-black transition-all duration-300">
            Order via WhatsApp
          </a>
        </motion.div>
      </div>

      <motion.div 
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-luxury-gold opacity-50"
      >
        <ChevronDown size={40} />
      </motion.div>
    </section>
  );
};

export default Hero;

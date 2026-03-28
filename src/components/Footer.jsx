import React from 'react';
import { Music, Instagram, Facebook, Twitter } from 'lucide-react';
import { restaurantData } from '../data/restaurantData';

const Footer = () => {
  return (
    <footer className="bg-luxury-charcoal py-16 border-t border-white/5">
      <div className="section-padding flex flex-col md:flex-row justify-between items-center gap-10">
        <div className="flex flex-col items-center md:items-start">
          <div className="flex items-center gap-2 mb-4">
            <Music className="text-luxury-gold" />
            <span className="text-3xl font-bold font-serif tracking-widest text-luxury-gold">{restaurantData.name}</span>
          </div>
          <p className="text-gray-500 text-sm max-w-xs text-center md:text-left">
            Crafting memories with music, great food, and the finest spirits in Visakhapatnam.
          </p>
        </div>

        <div className="flex gap-6">
          <a href="#" className="p-3 bg-white/5 rounded-full hover:text-luxury-gold transition-colors"><Instagram /></a>
          <a href="#" className="p-3 bg-white/5 rounded-full hover:text-luxury-gold transition-colors"><Facebook /></a>
          <a href="#" className="p-3 bg-white/5 rounded-full hover:text-luxury-gold transition-colors"><Twitter /></a>
        </div>

        <div className="text-gray-500 text-sm">
          &copy; {new Date().getFullYear()} {restaurantData.name}. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;

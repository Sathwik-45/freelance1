import React, { useState } from 'react';
import { Menu, X, Music, Phone } from 'lucide-react';
import { restaurantData } from '../data/restaurantData';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="fixed w-full z-50 glass-morphism top-0">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Music className="text-luxury-gold" />
          <span className="text-2xl font-bold font-serif tracking-widest text-luxury-gold">{restaurantData.name}</span>
        </div>
        
        {/* Desktop Links */}
        <div className="hidden md:flex gap-8 items-center font-medium">
          <a href="#home" className="hover:text-luxury-gold transition-colors">Home</a>
          <a href="#menu" className="hover:text-luxury-gold transition-colors">Menu</a>
          <a href="#about" className="hover:text-luxury-gold transition-colors">About</a>
          <a href="#contact" className="hover:text-luxury-gold transition-colors">Contact</a>
          <a href={`tel:${restaurantData.phone}`} className="bg-luxury-gold text-black px-4 py-2 rounded-full flex items-center gap-2 hover:bg-white transition-all transform hover:scale-105 active:scale-95">
            <Phone size={18} />
            Call Now
          </a>
        </div>

        {/* Mobile Toggle */}
        <button className="md:hidden text-white" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden absolute top-full left-0 w-full glass-morphism py-6 flex flex-col items-center gap-6 animate-in slide-in-from-top duration-300">
          <a href="#home" onClick={() => setIsOpen(false)}>Home</a>
          <a href="#menu" onClick={() => setIsOpen(false)}>Menu</a>
          <a href="#about" onClick={() => setIsOpen(false)}>About</a>
          <a href="#contact" onClick={() => setIsOpen(false)}>Contact</a>
          <a href={`tel:${restaurantData.phone}`} className="bg-luxury-gold text-black px-6 py-3 rounded-full flex items-center gap-2">
            <Phone size={18} />
            Call Now
          </a>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

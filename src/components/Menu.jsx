import React from 'react';
import { motion } from 'framer-motion';
import { restaurantData } from '../data/restaurantData';

const Menu = () => {
  return (
    <section id="menu" className="bg-secondary/30">
      <div className="section-padding">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 gold-border inline-block pb-2">Our Menu</h2>
          <p className="text-gray-400 mt-4">Curated selections from the best kitchen in {restaurantData.branch}</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12">
          {restaurantData.menu.map((category, idx) => (
            <motion.div 
              key={idx}
              initial={{ opacity: 0, x: idx % 2 === 0 ? -20 : 20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="glass-morphism p-8 rounded-2xl"
            >
              <h3 className="text-2xl font-bold text-luxury-gold mb-8 flex items-center">
                <span className="w-8 h-[2px] bg-luxury-gold mr-4"></span>
                {category.category}
              </h3>
              <div className="space-y-8">
                {category.items.map((item, itemIdx) => (
                  <div key={itemIdx}>
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-xl font-medium">{item.name}</h4>
                      <span className="text-luxury-gold font-bold">{item.price}</span>
                    </div>
                    <p className="text-sm text-gray-400 leading-relaxed italic">{item.description}</p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-16 text-center">
          <a 
            href={`https://wa.me/${restaurantData.whatsapp}`} 
            target="_blank" 
            rel="noreferrer"
            className="inline-block bg-luxury-gold text-black font-bold py-4 px-12 rounded-full hover:bg-white transition-all transform hover:scale-105 active:scale-95 shadow-2xl"
          >
            Full Menu & Order Now
          </a>
        </div>
      </div>
    </section>
  );
};

export default Menu;

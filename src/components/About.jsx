import React from 'react';
import { motion } from 'framer-motion';
import { Star, Music, Beer, Utensils } from 'lucide-react';
import { restaurantData } from '../data/restaurantData';

const About = () => {
  const icons = [Music, Beer, Utensils, Star];

  return (
    <section id="about" className="bg-luxury-charcoal">
      <div className="section-padding grid md:grid-cols-2 gap-16 items-center">
        <motion.div 
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="relative"
        >
          <img 
            src="https://images.unsplash.com/photo-1552566626-52f8b828add9?auto=format&fit=crop&q=80&w=1000" 
            alt="SOMAA Ambiance" 
            className="rounded-3xl shadow-2xl relative z-10"
          />
          <div className="absolute -bottom-6 -right-6 w-full h-full border-2 border-luxury-gold rounded-3xl -z-0"></div>
        </motion.div>

        <div>
          <h2 className="text-4xl md:text-5xl mb-6 gold-border inline-block pb-2">About {restaurantData.name}</h2>
          <p className="text-gray-300 text-lg mb-8 leading-relaxed">
            Located in the heart of {restaurantData.branch}, Visakhapatnam, we bring you a unique fusion of premium dining and live entertainment. With a stellar {restaurantData.rating}/5 rating from over {restaurantData.reviewsCount} happy patrons, we pride ourselves on being the city's favorite {restaurantData.type}.
          </p>
          
          <div className="grid grid-cols-2 gap-6">
            {restaurantData.highlights.slice(0, 4).map((text, idx) => {
              const Icon = icons[idx] || Star;
              return (
                <div key={idx} className="flex items-center gap-3">
                  <div className="p-3 bg-white/5 rounded-full text-luxury-gold">
                    <Icon size={24} />
                  </div>
                  <span className="font-medium">{text}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;

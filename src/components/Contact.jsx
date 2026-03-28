import React from 'react';
import { MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { restaurantData } from '../data/restaurantData';

const Contact = () => {
  return (
    <section id="contact" className="bg-luxury-charcoal">
      <div className="section-padding">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl mb-4 gold-border inline-block pb-2">Visit Us</h2>
          <p className="text-gray-400 mt-4">We're located in the heart of the city</p>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 bg-secondary/20 rounded-3xl overflow-hidden shadow-2xl">
          {/* Map */}
          <div className="h-[400px] lg:h-auto min-h-[400px]">
             <iframe 
                src={restaurantData.mapsEmbed}
                className="w-full h-full border-0"
                loading="lazy" 
                referrerPolicy="no-referrer-when-downgrade"
                title="Google Maps"
             ></iframe>
          </div>

          {/* Info */}
          <div className="p-10 flex flex-col justify-center space-y-10">
            <div className="flex items-start gap-6">
              <div className="p-4 bg-luxury-gold/10 rounded-2xl text-luxury-gold">
                <MapPin size={32} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Location</h4>
                <p className="text-gray-400 max-w-sm leading-relaxed">{restaurantData.address}</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="p-4 bg-luxury-gold/10 rounded-2xl text-luxury-gold">
                <Phone size={32} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Reservations</h4>
                <p className="text-gray-400">{restaurantData.phone}</p>
                <p className="text-luxury-gold text-sm italic mt-1">Available 11 AM - 11:30 PM</p>
              </div>
            </div>

            <div className="flex items-start gap-6">
              <div className="p-4 bg-luxury-gold/10 rounded-2xl text-luxury-gold">
                <Clock size={32} />
              </div>
              <div>
                <h4 className="text-xl font-bold mb-2">Timing</h4>
                <p className="text-gray-400">Open Daily: 11:00 AM - 11:30 PM</p>
              </div>
            </div>

            <a 
              href={`https://wa.me/${restaurantData.whatsapp}`} 
              className="flex items-center justify-center gap-3 bg-[#25D366] text-white py-4 px-8 rounded-2xl font-bold hover:brightness-110 transition-all shadow-lg active:scale-95"
            >
              <MessageCircle size={24} />
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

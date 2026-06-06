import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Home, LineChart, Compass, ShieldCheck, Map, ArrowRight, Check, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { SERVICES } from '../data';
import { Service } from '../types';

// Map icons explicitly to avoid runtime dynamic lookup errors
const iconMap: Record<string, React.ComponentType<any>> = {
  Home: Home,
  LineChart: LineChart,
  Compass: Compass,
  ShieldCheck: ShieldCheck,
  Map: Map,
};

export default function Services() {
  const [selectedService, setSelectedService] = useState<Service | null>(null);

  return (
    <div id="services-view" className="bg-bento-bg text-bento-white min-h-screen">
      {/* 1. Hero Block */}
      <section id="services-hero" className="relative h-80 flex items-center justify-center overflow-hidden border-b border-white/5">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1600&q=80"
            alt="Services Strategy Background"
            className="w-full h-full object-cover object-center scale-100 filter brightness-[0.15]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-bento-bg via-transparent" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10 pt-4">
          <span className="text-gold text-xs font-bold font-mono tracking-widest uppercase block mb-2">Professional Portfolios</span>
          <h1 className="text-3xl md:text-4xl font-serif text-white tracking-tight">Services & Frameworks</h1>
        </div>
      </section>

      {/* 2. Services Grid */}
      <section id="services-grid-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-1 bg-white/5 border border-white/5 p-px">
          {SERVICES.map((service) => {
            const IconComponent = iconMap[service.iconName] || Home;
            return (
              <div
                key={service.id}
                className="bg-bento-tile flex flex-col group hover:bg-[#161619] transition-all duration-300"
              >
                {/* Thumbnail Header */}
                <div className="relative h-48 overflow-hidden shrink-0">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover object-center filter grayscale contrast-115 group-hover:grayscale-0 group-hover:scale-102 transition-all duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-bento-tile via-bento-tile/40 to-transparent" />
                  
                  {/* Floating Action icon wrapper */}
                  <div className="absolute bottom-4 left-6 h-10 w-10 bg-gold flex items-center justify-center text-bento-bg font-bold shadow-xl">
                    <IconComponent className="h-4.5 w-4.5 stroke-[2]" />
                  </div>
                </div>

                {/* Card Body */}
                <div className="p-6 pt-6 flex flex-col flex-grow">
                  <h2 className="text-md font-serif text-white mb-2 group-hover:text-gold transition-colors leading-snug">
                    {service.title}
                  </h2>
                  <p className="text-xs text-white/60 leading-relaxed mb-6 font-sans">
                    {service.description}
                  </p>

                  {/* Bullet previews (First 2 bullets) */}
                  <ul className="space-y-2 mb-6 mt-auto text-xs text-white/50 border-t border-white/5 pt-4">
                    {service.details.slice(0, 2).map((item, idx) => (
                      <li key={idx} className="flex items-center space-x-2">
                        <Check className="h-3.5 w-3.5 text-gold shrink-0" />
                        <span className="truncate">{item}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Interactive Trigger block */}
                  <button
                    onClick={() => setSelectedService(service)}
                    className="w-full bg-white/5 hover:bg-gold text-white hover:text-bento-bg font-mono font-bold py-3 text-[10px] uppercase tracking-widest transition-all duration-300 flex items-center justify-center space-x-2 cursor-pointer"
                  >
                    <span>Learn More →</span>
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 3. Dynamic Service Drawer/Detail Lightbox Modal */}
      <AnimatePresence>
        {selectedService && (
          <div id="service-overlay-modal" className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Dark blur overlay behind */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedService(null)}
              className="absolute inset-0 bg-bento-bg/85 backdrop-blur-xs"
            />

            {/* Modal Body Card */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 15 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 15 }}
              transition={{ type: 'spring', damping: 25, stiffness: 260 }}
              className="relative w-full max-w-2xl bg-bento-tile border border-white/5 shadow-2xl overflow-hidden z-10"
            >
              {/* Image banner inside modal */}
              <div className="relative h-52">
                <img
                  src={selectedService.image}
                  alt={selectedService.title}
                  className="w-full h-full object-cover object-center filter brightness-[0.25] grayscale"
                />
                <button
                  id="close-modal-btn"
                  onClick={() => setSelectedService(null)}
                  className="absolute top-4 right-4 bg-bento-bg border border-white/5 text-white/50 hover:text-gold hover:bg-white/10 p-2 transition-colors focus:outline-none cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
                <div className="absolute bottom-6 left-6 right-6">
                  <span className="text-[9px] text-gold font-bold uppercase tracking-widest font-mono">Detailed Portfolio Service</span>
                  <h3 className="text-lg sm:text-xl font-serif text-white mt-1 mb-0 leading-tight">
                    {selectedService.title}
                  </h3>
                </div>
              </div>

              {/* Modal Details list */}
              <div className="p-6 md:p-8 space-y-6">
                <p className="text-white/70 text-xs sm:text-sm leading-relaxed font-sans">
                  {selectedService.description}
                </p>

                <div className="space-y-3">
                  <h4 className="text-[9px] font-bold text-white uppercase tracking-widest font-mono">
                    Service Scope & Core Deliverables
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-1 bg-white/5 border border-white/5 p-px text-xs text-white/60">
                    {selectedService.details.map((bullet, index) => (
                      <div key={index} className="flex items-start space-x-2 bg-bento-tile p-3 font-sans">
                        <Check className="h-4 w-4 text-gold shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Submitting Inquiry directly linked */}
                <div className="flex justify-end items-center space-x-4 pt-4 border-t border-white/5">
                  <button
                    onClick={() => setSelectedService(null)}
                    className="text-[10px] uppercase font-bold text-white/40 hover:text-white transition-colors tracking-widest font-mono cursor-pointer"
                  >
                    Close Overview
                  </button>
                  <Link
                    to="/contact"
                    className="px-5 py-3.5 bg-gold text-bento-bg font-bold text-[10px] uppercase tracking-widest font-mono transition-transform"
                  >
                    Send Instant Inquiry
                  </Link>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 4. Corporate Stats Overview */}
      <section id="services-standards" className="bg-bento-tile border-t border-white/5 py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 text-center space-y-6">
          <span className="text-gold text-xs font-bold font-mono uppercase tracking-widest block">Rivers State Trusted Partners</span>
          <h2 className="text-2xl md:text-3xl font-serif text-white leading-tight max-w-2xl mx-auto">
            Our commitment is to deliver structural durability and secure title transactions.
          </h2>
          <p className="text-white/50 text-xs leading-relaxed max-w-xl mx-auto font-sans">
            Every property managed or developed by Jodav Realty complies with the most pristine legal, survey, and civil engineering verification procedures in Nigeria.
          </p>
          <div className="pt-4">
            <Link
              to="/contact"
              className="inline-flex items-center space-x-3 bg-white/5 hover:bg-gold hover:text-bento-bg border border-white/10 hover:border-transparent text-white font-mono font-bold px-6 py-4 text-[10px] uppercase tracking-widest transition-all"
            >
              <span>Schedule Professional Consultation</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

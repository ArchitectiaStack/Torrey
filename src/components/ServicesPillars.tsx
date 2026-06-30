import { useState } from 'react';
import { Home, Layers, RefreshCw, Compass, ArrowRight, X, Sparkles } from 'lucide-react';
import { services, ServiceItem } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function ServicesPillars() {
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);

  const getIcon = (iconName: string, className: string) => {
    switch (iconName) {
      case 'Home':
        return <Home className={className} strokeWidth={1.2} />;
      case 'Layers':
        return <Layers className={className} strokeWidth={1.2} />;
      case 'RefreshCw':
        return <RefreshCw className={className} strokeWidth={1.2} />;
      case 'Compass':
        return <Compass className={className} strokeWidth={1.2} />;
      default:
        return <Home className={className} strokeWidth={1.2} />;
    }
  };

  return (
    <section id="services" className="bg-dark-900 py-24 border-t border-dark-800/40 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Section Header */}
        <div id="about" className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20">
          <div className="lg:col-span-5">
            <span className="text-gold-400 font-sans text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
              ABOUT TERRAFORMA
            </span>
            <h2 className="text-white font-serif text-3xl md:text-4xl lg:text-5xl font-light tracking-tight leading-tight">
              Designing for the Land, <br />
              <span className="italic font-normal text-gold-300">Crafting for Generations</span>
            </h2>
          </div>
          <div className="lg:col-span-7 flex flex-col justify-end">
            <p className="text-stone-300 font-sans text-sm md:text-base leading-relaxed tracking-wide mb-6">
              Founded on the belief that luxury homes should work in absolute synergy with their context, 
              TerraForma designs and construct estates that feel organically grown from the desert. 
              We blend raw primordial textures with ultra-modern architectural science, respecting the landscape 
              while building solid fortresses of contemporary luxury.
            </p>
            <div className="flex gap-12 items-center mt-4">
              <div>
                <span className="block font-serif text-3xl text-gold-400 font-light">01</span>
                <span className="text-[10px] text-stone-500 tracking-[0.2em] uppercase">Contextual Design</span>
              </div>
              <div>
                <span className="block font-serif text-3xl text-gold-400 font-light">02</span>
                <span className="text-[10px] text-stone-500 tracking-[0.2em] uppercase">Master Handcraft</span>
              </div>
              <div>
                <span className="block font-serif text-3xl text-gold-400 font-light font-sans font-medium">03</span>
                <span className="text-[10px] text-stone-500 tracking-[0.2em] uppercase">Sustainable Performance</span>
              </div>
            </div>
          </div>
        </div>

        {/* Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-x-8 gap-y-12 border-t border-dark-800/50 pt-16">
          {services.map((service, index) => (
            <div
              key={service.id}
              className="group flex flex-col items-start focus-within:ring-1 focus-within:ring-gold-400 p-4 rounded-none hover:bg-dark-800/20 transition-all duration-300"
            >
              {/* Pillar Icon */}
              <div className="text-gold-400 mb-6 relative p-1">
                <div className="absolute inset-0 bg-gold-400/5 scale-0 group-hover:scale-110 rounded-full transition-transform duration-500" />
                {getIcon(service.iconName, "w-10 h-10 transition-transform duration-500 group-hover:scale-105")}
              </div>

              {/* Pillar Title */}
              <h3 className="text-white font-serif text-lg tracking-[0.1em] font-light mb-3 uppercase group-hover:text-gold-300 transition-colors duration-300">
                {service.name}
              </h3>

              {/* Pillar Description */}
              <p className="text-stone-400 font-sans text-xs md:text-sm leading-relaxed tracking-wide mb-6 flex-grow">
                {service.description}
              </p>

              {/* Interactive Learn More Trigger */}
              <button
                onClick={() => setActiveService(service)}
                className="group/btn inline-flex items-center gap-2 text-[10px] text-gold-400 tracking-[0.25em] font-medium uppercase hover:text-white transition-colors cursor-pointer focus:outline-none"
              >
                LEARN MORE
                <ArrowRight size={12} className="transition-transform duration-300 group-hover/btn:translate-x-1" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Service Detail Overlay/Modal */}
      <AnimatePresence>
        {activeService && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setActiveService(null)}
              className="absolute inset-0 bg-dark-950/80 backdrop-blur-md"
            />

            {/* Content Drawer */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-2xl bg-dark-800 border border-gold-400/20 p-8 md:p-12 shadow-2xl z-10"
            >
              <button
                onClick={() => setActiveService(null)}
                className="absolute top-6 right-6 text-stone-400 hover:text-white focus:outline-none cursor-pointer p-1"
                aria-label="Close"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-3 text-gold-400 mb-6">
                {getIcon(activeService.iconName, "w-8 h-8")}
                <span className="text-[10px] font-sans tracking-[0.3em] uppercase font-semibold">
                  TERRAFORMA PILLARS
                </span>
              </div>

              <h3 className="text-white font-serif text-2xl md:text-3xl font-light tracking-wide uppercase mb-4">
                {activeService.name}
              </h3>

              <div className="w-12 h-[1px] bg-gold-400 mb-6" />

              <p className="text-stone-300 font-sans text-sm md:text-base leading-relaxed tracking-wide mb-8">
                {activeService.details}
              </p>

              <div className="bg-dark-900/50 border border-dark-700 p-6 flex items-start gap-4">
                <Sparkles size={20} className="text-gold-400 shrink-0 mt-0.5" />
                <div>
                  <h4 className="text-gold-400 font-serif text-sm tracking-wide mb-1 uppercase">Our Guarantee</h4>
                  <p className="text-stone-400 font-sans text-xs leading-relaxed">
                    We employ rigorous, in-house quality controls, continuous thermal and materials testing, 
                    and expert local trade partners to execute this service to the highest global design standard.
                  </p>
                </div>
              </div>

              <div className="mt-8 flex justify-end">
                <button
                  onClick={() => {
                    setActiveService(null);
                    const contactSection = document.getElementById('contact');
                    if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3 bg-gold-400 hover:bg-gold-500 text-dark-950 font-sans text-[10px] tracking-[0.2em] font-semibold transition-all duration-300 uppercase cursor-pointer"
                >
                  INQUIRE ABOUT THIS SERVICE
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

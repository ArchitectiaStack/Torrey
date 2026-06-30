import { useState } from 'react';
import { ArrowRight, X, Sparkles, MapPin, Maximize2, ShieldCheck, Calendar } from 'lucide-react';
import { residences, Residence } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function ResidencesSection() {
  const [selectedResidence, setSelectedResidence] = useState<Residence | null>(null);

  return (
    <section id="residences" className="bg-dark-950 py-24 border-t border-dark-800/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Header Block */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-16">
          <div className="max-w-xl">
            <span className="text-gold-400 font-sans text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
              FEATURED RESIDENCES
            </span>
            <h2 className="text-white font-serif text-3xl md:text-4xl lg:text-5xl font-light tracking-tight leading-tight">
              Homes in Harmony <br />
              <span className="italic font-normal text-gold-300">with the Desert</span>
            </h2>
          </div>
          <div>
            <a
              href="#contact"
              className="group inline-flex items-center gap-4 px-6 py-3 border border-stone-800 hover:border-gold-400 text-stone-300 hover:text-gold-400 font-sans text-xs tracking-[0.25em] transition-all duration-300 uppercase"
            >
              VIEW ALL RESIDENCES
              <ArrowRight size={14} className="transition-transform duration-300 group-hover:translate-x-1" />
            </a>
          </div>
        </div>

        {/* Showcase Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {residences.map((residence) => (
            <div
              key={residence.id}
              onClick={() => setSelectedResidence(residence)}
              className="group cursor-pointer flex flex-col justify-between"
            >
              {/* Image Card with hidden overlay */}
              <div className="relative overflow-hidden aspect-[4/3] bg-dark-900 mb-6 border border-dark-800/40">
                <img
                  src={residence.image}
                  alt={residence.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-95 group-hover:brightness-100"
                />
                {/* Overlay on Hover */}
                <div className="absolute inset-0 bg-dark-950/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center">
                  <span className="px-5 py-2.5 bg-dark-950/85 backdrop-blur-sm border border-gold-400/30 text-gold-400 font-sans text-[10px] tracking-[0.25em] uppercase">
                    VIEW PORTFOLIO
                  </span>
                </div>
              </div>

              {/* Card Label */}
              <div>
                <h3 className="text-white font-serif text-lg tracking-[0.1em] font-light uppercase mb-1 group-hover:text-gold-300 transition-colors duration-300">
                  {residence.title}
                </h3>
                <div className="flex items-center gap-1.5 text-stone-500 font-sans text-xs uppercase tracking-wider">
                  <MapPin size={12} className="text-stone-600" />
                  <span>{residence.location}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Interactive Residence Detail Overlay Modal */}
      <AnimatePresence>
        {selectedResidence && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedResidence(null)}
              className="absolute inset-0 bg-dark-950/85 backdrop-blur-md"
            />

            {/* Modal Box */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0, y: 30 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.95, opacity: 0, y: 30 }}
              transition={{ type: 'spring', duration: 0.5 }}
              className="relative w-full max-w-4xl bg-dark-900 border border-gold-400/20 shadow-2xl z-10 my-8 flex flex-col md:flex-row overflow-hidden rounded-none"
            >
              <button
                onClick={() => setSelectedResidence(null)}
                className="absolute top-6 right-6 text-stone-400 hover:text-white z-20 focus:outline-none cursor-pointer p-1.5 bg-dark-950/60 backdrop-blur-sm border border-dark-800"
                aria-label="Close"
              >
                <X size={18} />
              </button>

              {/* Left Column: Media */}
              <div className="w-full md:w-1/2 relative bg-dark-950 aspect-[4/3] md:aspect-auto">
                <img
                  src={selectedResidence.image}
                  alt={selectedResidence.title}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-transparent to-transparent md:bg-gradient-to-r md:from-transparent md:to-dark-900" />
                <div className="absolute bottom-6 left-6 flex items-center gap-1.5 bg-dark-950/85 border border-gold-400/20 backdrop-blur-sm px-3.5 py-1.5 text-gold-300 text-[10px] tracking-[0.2em] uppercase font-sans">
                  <MapPin size={11} />
                  <span>{selectedResidence.location}</span>
                </div>
              </div>

              {/* Right Column: Details */}
              <div className="w-full md:w-1/2 p-8 md:p-12 overflow-y-auto max-h-[75vh] md:max-h-[85vh] flex flex-col justify-between">
                <div>
                  <span className="text-gold-400 font-sans text-[10px] tracking-[0.3em] uppercase font-semibold block mb-2">
                    RESIDENCE SPOTLIGHT
                  </span>
                  <h3 className="text-white font-serif text-2xl md:text-3xl font-light tracking-wide uppercase mb-4">
                    {selectedResidence.title}
                  </h3>
                  <div className="w-12 h-[1px] bg-gold-400 mb-6" />

                  <p className="text-stone-300 font-sans text-xs md:text-sm leading-relaxed tracking-wide mb-8">
                    {selectedResidence.description}
                  </p>

                  {/* Specs Grid */}
                  <div className="grid grid-cols-2 gap-y-4 gap-x-6 border-y border-dark-800 py-6 mb-8">
                    <div>
                      <span className="text-stone-500 text-[9px] tracking-widest uppercase block mb-1">Total Footprint</span>
                      <span className="text-white font-sans text-sm font-semibold">{selectedResidence.specs.area}</span>
                    </div>
                    <div>
                      <span className="text-stone-500 text-[9px] tracking-widest uppercase block mb-1">Completed Year</span>
                      <span className="text-white font-sans text-sm font-semibold">{selectedResidence.specs.year}</span>
                    </div>
                    <div>
                      <span className="text-stone-500 text-[9px] tracking-widest uppercase block mb-1">Accommodations</span>
                      <span className="text-white font-sans text-sm font-semibold">
                        {selectedResidence.specs.bedrooms} Beds / {selectedResidence.specs.bathrooms} Baths
                      </span>
                    </div>
                    <div>
                      <span className="text-stone-500 text-[9px] tracking-widest uppercase block mb-1">Core Materials</span>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {selectedResidence.specs.materials.slice(0, 2).map((m, idx) => (
                          <span key={idx} className="text-gold-400 border border-gold-400/20 bg-gold-400/5 text-[9px] px-2 py-0.5 rounded-none font-sans uppercase font-medium">
                            {m}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Highlights Bullet List */}
                  <div className="mb-8">
                    <h4 className="text-white font-serif text-xs tracking-wider uppercase mb-3 flex items-center gap-1.5">
                      <Sparkles size={13} className="text-gold-400" /> Key Features
                    </h4>
                    <ul className="space-y-2">
                      {selectedResidence.highlights.map((highlight, index) => (
                        <li key={index} className="flex items-start gap-2 text-stone-400 font-sans text-xs leading-relaxed">
                          <ShieldCheck size={14} className="text-gold-500 shrink-0 mt-0.5" />
                          <span>{highlight}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Bottom CTA within modal */}
                <div className="mt-4 pt-6 border-t border-dark-800">
                  <button
                    onClick={() => {
                      setSelectedResidence(null);
                      const contactSection = document.getElementById('contact');
                      if (contactSection) contactSection.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="w-full py-3 bg-gold-400 hover:bg-gold-500 text-dark-950 font-sans text-[11px] tracking-[0.2em] font-bold uppercase transition-all duration-300"
                  >
                    INQUIRE ABOUT THIS HOME STYLE
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </section>
  );
}

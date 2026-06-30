import { useState } from 'react';
import { ArrowRight, ShieldCheck, HelpCircle } from 'lucide-react';
import { materials, MaterialItem } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function MaterialsSection() {
  const [activeIdx, setActiveIdx] = useState(0);
  const currentMaterial = materials[activeIdx];

  return (
    <section id="materials" className="bg-dark-900 py-24 border-t border-dark-800/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Core Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Visual Asset & Material Highlight */}
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="relative aspect-[4/3] w-full overflow-hidden bg-dark-950 border border-dark-800/40 group">
              <img
                src="/src/assets/images/raw_materials_1782757767737.jpg"
                alt="TerraForma Architectural Raw Materials"
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 filter brightness-90 group-hover:brightness-95"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/80 via-transparent to-transparent" />
              
              {/* Dynamic Overlay Tag */}
              <div className="absolute bottom-6 left-6 right-6 flex items-center justify-between">
                <div>
                  <span className="text-[10px] text-stone-500 tracking-[0.25em] uppercase font-semibold">Active Selection</span>
                  <p className="text-white font-serif text-lg tracking-[0.05em] uppercase">{currentMaterial.name}</p>
                </div>
                <div className="text-gold-400 border border-gold-400/30 bg-gold-400/5 text-[9px] px-3 py-1 font-sans uppercase font-medium tracking-widest">
                  PHASE {currentMaterial.step}
                </div>
              </div>
            </div>
            
            {/* Interactive Property Highlights */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 bg-dark-950/40 border border-dark-800/50 p-6">
              {currentMaterial.properties.map((prop, idx) => (
                <div key={idx} className="flex flex-col gap-1.5 border-l-2 border-gold-400/40 pl-3">
                  <span className="text-[9px] text-stone-500 tracking-wider font-semibold uppercase">BENEFIT 0{idx + 1}</span>
                  <span className="text-white font-sans text-xs font-medium leading-relaxed tracking-wide">{prop}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Narrative & Materials list */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <span className="text-gold-400 font-sans text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
              OUR MATERIALS. OUR STORY.
            </span>
            <h2 className="text-white font-serif text-3xl md:text-4xl font-light tracking-tight leading-tight mb-6">
              Rooted in Place. <br />
              <span className="italic font-normal text-gold-300">Built to Last.</span>
            </h2>
            
            <p className="text-stone-300 font-sans text-xs md:text-sm leading-relaxed tracking-wide mb-10 max-w-xl">
              We believe the best homes emerge from absolute respect—for the land, for natural raw elements, 
              and for the people who live there. Our structural palette is warm, elemental, honest, and sourced locally 
              to minimize ecological footprints while guaranteeing thermal insulation.
            </p>

            {/* Interactive Tabbed List */}
            <div className="space-y-4 border-t border-dark-800/60 pt-8 mb-8">
              {materials.map((mat, idx) => (
                <div key={mat.id} className="border-b border-dark-800/40 pb-4">
                  <button
                    onClick={() => setActiveIdx(idx)}
                    className="w-full flex items-center justify-between text-left group/btn focus:outline-none cursor-pointer"
                  >
                    <div className="flex items-center gap-6">
                      <span className={`font-serif text-sm transition-colors duration-300 ${
                        idx === activeIdx ? 'text-gold-400' : 'text-stone-600 group-hover/btn:text-stone-400'
                      }`}>
                        {mat.step}
                      </span>
                      <span className={`font-serif text-base tracking-[0.1em] transition-colors duration-300 ${
                        idx === activeIdx ? 'text-white font-medium' : 'text-stone-400 group-hover/btn:text-gold-300'
                      }`}>
                        {mat.name}
                      </span>
                    </div>
                    <span className={`text-[10px] tracking-[0.2em] font-sans font-medium transition-all duration-300 ${
                      idx === activeIdx ? 'text-gold-400 opacity-100 translate-x-0' : 'text-stone-600 opacity-0 -translate-x-2 group-hover/btn:opacity-100 group-hover/btn:translate-x-0'
                    }`}>
                      EXPLORE →
                    </span>
                  </button>

                  {/* Dynamic description accordion */}
                  <AnimatePresence initial={false}>
                    {idx === activeIdx && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.3 }}
                        className="overflow-hidden"
                      >
                        <p className="text-stone-400 font-sans text-xs leading-relaxed tracking-wide pt-3 pl-11 max-w-xl">
                          {mat.description}
                        </p>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>

            {/* Bottom Section Link */}
            <div>
              <a
                href="#contact"
                className="group inline-flex items-center gap-2.5 text-[10px] text-gold-400 tracking-[0.25em] font-semibold uppercase hover:text-white transition-colors"
              >
                EXPLORE OUR BUILDING STANDARDS
                <ArrowRight size={12} className="transition-transform duration-300 group-hover:translate-x-1" />
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}

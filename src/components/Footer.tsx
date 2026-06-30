import { ArrowUp, Instagram, Share2, Compass } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-dark-950 border-t border-dark-800/60 py-16 text-stone-400 font-sans text-xs">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Upper Grid Layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-12 mb-16">
          
          {/* Column 1: Brand & Logo */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            <a href="#" className="flex items-center gap-3 group focus:outline-none w-fit">
              <div className="relative w-8 h-8 flex items-center justify-center shrink-0">
                <div className="absolute inset-0 border-2 border-gold-400 rotate-45" />
                <span className="text-gold-400 font-serif font-bold text-lg">T</span>
              </div>
              <div className="flex flex-col">
                <span className="text-white font-serif font-bold text-base tracking-[0.2em] leading-none">
                  TERRAFORMA
                </span>
                <span className="text-[9px] text-stone-500 font-sans tracking-[0.35em] uppercase leading-relaxed mt-0.5">
                  Residences
                </span>
              </div>
            </a>
            
            <p className="text-stone-500 text-xs leading-relaxed max-w-sm">
              We create site-driven architectural marvels in the desert. 
              Our structures celebrate the geological history of the Earth, 
              offering a refined modern sanctuary for generations to come.
            </p>
          </div>

          {/* Column 2: ABOUT */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-serif text-[10px] tracking-widest uppercase mb-4 font-semibold">ABOUT</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Our Story</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Our Team</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Awards & Praise</a></li>
            </ul>
          </div>

          {/* Column 3: SERVICES */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-serif text-[10px] tracking-widest uppercase mb-4 font-semibold">SERVICES</h4>
            <ul className="space-y-3">
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Custom Homes</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Design + Build</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Renovations</a></li>
              <li><a href="#services" className="hover:text-gold-400 transition-colors">Land + Planning</a></li>
            </ul>
          </div>

          {/* Column 4: RESIDENCES */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-serif text-[10px] tracking-widest uppercase mb-4 font-semibold">RESIDENCES</h4>
            <ul className="space-y-3">
              <li><a href="#residences" className="hover:text-gold-400 transition-colors">Featured Homes</a></li>
              <li><a href="#residences" className="hover:text-gold-400 transition-colors">All Projects</a></li>
            </ul>
          </div>

          {/* Column 5: RESOURCES */}
          <div className="lg:col-span-2">
            <h4 className="text-white font-serif text-[10px] tracking-widest uppercase mb-4 font-semibold">RESOURCES</h4>
            <ul className="space-y-3">
              <li><a href="#materials" className="hover:text-gold-400 transition-colors">Materials Palette</a></li>
              <li><a href="#process" className="hover:text-gold-400 transition-colors">Build Journal</a></li>
              <li><a href="#process" className="hover:text-gold-400 transition-colors">Technical FAQs</a></li>
            </ul>
          </div>

        </div>

        {/* Lower row: Copyright, socials, scroll up */}
        <div className="border-t border-dark-800/60 pt-8 flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Socials */}
          <div className="flex items-center gap-6">
            <span className="text-stone-500 font-sans text-[10px] tracking-wider uppercase font-semibold">
              FOLLOW ALONG
            </span>
            <div className="flex gap-4">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 flex items-center justify-center border border-dark-800 hover:border-gold-400 hover:text-gold-400 transition-colors"
                aria-label="Instagram"
              >
                <Instagram size={14} />
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 flex items-center justify-center border border-dark-800 hover:border-gold-400 hover:text-gold-400 transition-colors"
                aria-label="Pinterest"
              >
                <Compass size={14} />
              </a>
              <a
                href="https://houzz.com"
                target="_blank"
                rel="noreferrer"
                className="w-8 h-8 flex items-center justify-center border border-dark-800 hover:border-gold-400 hover:text-gold-400 transition-colors font-sans text-[10px] font-bold"
                aria-label="Houzz"
              >
                H
              </a>
            </div>
          </div>

          {/* Copyright details */}
          <div className="text-center md:text-right flex flex-col md:flex-row gap-2 md:gap-6 text-stone-500 text-[11px]">
            <span>© 2026 TerraForma Residences. All Rights Reserved.</span>
            <span className="hidden md:inline">/</span>
            <a href="#" className="hover:text-gold-400 transition-colors">Privacy Policy</a>
          </div>

          {/* Scroll up */}
          <button
            onClick={scrollToTop}
            className="group flex items-center justify-center w-10 h-10 border border-dark-800 hover:border-gold-400 hover:text-gold-400 transition-all duration-300 cursor-pointer"
            aria-label="Scroll to top"
          >
            <ArrowUp size={15} className="transition-transform duration-300 group-hover:-translate-y-1" />
          </button>
        </div>
      </div>
    </footer>
  );
}

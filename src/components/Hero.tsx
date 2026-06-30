import { ArrowRight, ChevronDown } from 'lucide-react';
import { motion } from 'motion/react';

export default function Hero() {
  const scrollToResidences = () => {
    const section = document.getElementById('residences');
    if (section) {
      section.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section
      id="home"
      className="relative h-screen flex items-center justify-center overflow-hidden bg-dark-950"
    >
      {/* Background Image Container with Ken Burns effect */}
      <div className="absolute inset-0 z-0">
        <motion.div
          initial={{ scale: 1.1, opacity: 0 }}
          animate={{ scale: 1, opacity: 0.55 }}
          transition={{ duration: 2.2, ease: 'easeOut' }}
          className="w-full h-full bg-cover bg-center"
          style={{
            backgroundImage: "url('/src/assets/images/hero_residence_1782757713123.jpg')",
          }}
        />
        {/* Cinematic Vignettes and Gradients */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-900 via-dark-950/40 to-dark-950/80" />
        <div className="absolute inset-0 bg-gradient-to-r from-dark-950/70 via-transparent to-dark-950/10" />
        <div className="absolute inset-0 bg-radial-[circle_at_center] from-transparent to-dark-950/50" />
      </div>

      {/* Hero Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12 w-full mt-16 md:mt-24">
        <div className="max-w-3xl">
          {/* Subtitle */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="flex items-center gap-4 mb-6"
          >
            <span className="w-12 h-[1px] bg-gold-400" />
            <span className="text-gold-400 font-sans text-xs md:text-sm tracking-[0.35em] uppercase font-semibold">
              BUILDING WITH LAND. DESIGNING FOR LIFE.
            </span>
          </motion.div>

          {/* Heading */}
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.5 }}
            className="text-white font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-light tracking-tight leading-[1.1] mb-8"
          >
            High Desert Living. <br />
            <span className="italic font-normal text-gold-300">Crafted to Endure.</span>
          </motion.h1>

          {/* Paragraph */}
          <motion.p
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="text-stone-300 font-sans text-sm md:text-base leading-relaxed tracking-wide max-w-xl mb-12"
          >
            TerraForma Residences is a premier high-desert design and construction firm. 
            We engineer timeless, site-integrated luxury estates that honor the fragile desert geography 
            while elevating modern sustainable living to an absolute art form.
          </motion.p>

          {/* Action Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="flex flex-col sm:flex-row items-start sm:items-center gap-6"
          >
            <button
              id="hero-explore"
              onClick={scrollToResidences}
              className="group flex items-center gap-4 px-8 py-4 bg-gold-400 hover:bg-gold-500 text-dark-950 font-sans text-xs tracking-[0.25em] font-semibold transition-all duration-500 focus:outline-none uppercase rounded-none hover:shadow-[0_0_25px_rgba(197,168,128,0.35)] cursor-pointer"
            >
              EXPLORE OUR WORK
              <ArrowRight size={16} className="transition-transform duration-500 group-hover:translate-x-2" />
            </button>
            
            <a
              href="#about"
              className="group flex items-center gap-3 text-stone-300 hover:text-gold-400 font-sans text-xs tracking-[0.25em] uppercase py-3 transition-colors duration-300 focus:outline-none"
            >
              OUR HERITAGE
              <span className="block w-6 h-[1px] bg-stone-500 group-hover:bg-gold-400 group-hover:w-10 transition-all duration-300" />
            </a>
          </motion.div>
        </div>
      </div>

      {/* Absolute Bottom Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: [0, 1, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, delay: 1.5 }}
        onClick={scrollToResidences}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2 z-10 flex flex-col items-center gap-2 text-stone-400 hover:text-gold-400 cursor-pointer transition-colors"
      >
        <span className="text-[9px] tracking-[0.3em] font-sans uppercase">Scroll</span>
        <ChevronDown size={18} />
      </motion.div>
    </section>
  );
}

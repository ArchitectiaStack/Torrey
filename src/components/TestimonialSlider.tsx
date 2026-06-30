import { useState } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { testimonials, Testimonial } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function TestimonialSlider() {
  const [currentIdx, setCurrentIdx] = useState(0);
  const currentTestimonial = testimonials[currentIdx];

  const handleNext = () => {
    setCurrentIdx((prev) => (prev + 1) % testimonials.length);
  };

  const handlePrev = () => {
    setCurrentIdx((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="bg-dark-950 py-24 border-t border-dark-800/40 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Left Column: Quotes and Speaker info */}
          <div className="lg:col-span-6 flex flex-col justify-between h-full min-h-[350px]">
            <div>
              {/* Decorative Quote Icon */}
              <div className="text-gold-400 mb-8 opacity-40">
                <Quote size={40} strokeWidth={1} />
              </div>

              {/* Slider Content Wrapper */}
              <div className="relative min-h-[220px]">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentTestimonial.id}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.4 }}
                    className="absolute inset-0"
                  >
                    <blockquote className="text-white font-serif text-xl sm:text-2xl md:text-3xl font-light italic leading-relaxed tracking-wide mb-8">
                      "{currentTestimonial.quote}"
                    </blockquote>
                    
                    <div className="flex flex-col gap-1">
                      <cite className="text-gold-400 font-sans text-[11px] md:text-xs tracking-[0.25em] font-semibold uppercase not-italic">
                        {currentTestimonial.author}
                      </cite>
                      <span className="text-stone-500 font-sans text-[10px] tracking-wider uppercase">
                        {currentTestimonial.location}
                      </span>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>

            {/* Slider Navigation Indicators */}
            <div className="flex items-center gap-6 mt-12 lg:mt-6">
              <div className="flex gap-3">
                <button
                  onClick={handlePrev}
                  className="w-10 h-10 flex items-center justify-center border border-dark-800 hover:border-gold-400 text-stone-500 hover:text-gold-400 cursor-pointer transition-colors focus:outline-none"
                  aria-label="Previous Testimonial"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  onClick={handleNext}
                  className="w-10 h-10 flex items-center justify-center border border-dark-800 hover:border-gold-400 text-stone-500 hover:text-gold-400 cursor-pointer transition-colors focus:outline-none"
                  aria-label="Next Testimonial"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
              
              <div className="text-stone-500 font-sans text-xs tracking-widest uppercase">
                {String(currentIdx + 1).padStart(2, '0')} <span className="text-stone-700">/</span> {String(testimonials.length).padStart(2, '0')}
              </div>
            </div>
          </div>

          {/* Right Column: High-fidelity Picture */}
          <div className="lg:col-span-6">
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-dark-900 border border-dark-800/40">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentTestimonial.id}
                  src={currentTestimonial.image}
                  alt={`Home exterior by ${currentTestimonial.author}`}
                  referrerPolicy="no-referrer"
                  initial={{ opacity: 0, scale: 1.05 }}
                  animate={{ opacity: 0.85, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.98 }}
                  transition={{ duration: 0.6 }}
                  className="w-full h-full object-cover"
                />
              </AnimatePresence>
              {/* Overlay vignette */}
              <div className="absolute inset-0 bg-gradient-to-t from-dark-950/60 via-transparent to-transparent" />
              <div className="absolute top-4 right-4 bg-dark-950/80 backdrop-blur-sm border border-dark-800/60 px-3 py-1 text-stone-400 text-[9px] tracking-wider uppercase font-sans">
                Verified Owner Portfolio
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

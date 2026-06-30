import React, { useState } from 'react';
import { X, Check, ArrowRight, ArrowLeft, Calculator, Sparkles, MapPin, ShieldCheck, Hammer } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface InquiryModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function InquiryModal({ isOpen, onClose }: InquiryModalProps) {
  const [step, setStep] = useState(1);
  const [selection, setSelection] = useState({
    location: 'Scottsdale (Sonoran Foothills)',
    terrainType: 'Gentle Wash',
    material: 'Rammed Earth',
    size: 4500,
    name: '',
    email: '',
    phone: '',
  });

  const [submitted, setSubmitted] = useState(false);

  // Estimates parameters based on real architectural metrics
  const getRatePerSqFt = (mat: string) => {
    switch (mat) {
      case 'Rammed Earth': return 480;
      case 'Raw Concrete & Limestone': return 520;
      case 'Weathered Steel & Charred Cedar': return 490;
      default: return 450;
    }
  };

  const getTerrainFactor = (terrain: string) => {
    switch (terrain) {
      case 'Rocky Boulder Slope': return 1.20; // 20% premium
      case 'Gentle Wash': return 1.05; // 5% premium
      case 'Flat Basin': return 1.0;
      default: return 1.0;
    }
  };

  const rate = getRatePerSqFt(selection.material);
  const factor = getTerrainFactor(selection.terrainType);
  const estimatedCost = selection.size * rate * factor;

  const handleNext = () => setStep((prev) => Math.min(prev + 1, 4));
  const handlePrev = () => setStep((prev) => Math.max(prev - 1, 1));

  const handleFormSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleReset = () => {
    setStep(1);
    setSubmitted(false);
    setSelection({
      location: 'Scottsdale (Sonoran Foothills)',
      terrainType: 'Gentle Wash',
      material: 'Rammed Earth',
      size: 4500,
      name: '',
      email: '',
      phone: '',
    });
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
      {/* Backdrop */}
      <div onClick={onClose} className="absolute inset-0 bg-dark-950/85 backdrop-blur-md" />

      {/* Main Container */}
      <div className="relative w-full max-w-3xl bg-dark-900 border border-gold-400/30 shadow-2xl z-10 overflow-hidden flex flex-col md:flex-row min-h-[500px]">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-stone-400 hover:text-white z-20 focus:outline-none cursor-pointer p-1.5 bg-dark-950/60 border border-dark-800"
          aria-label="Close"
        >
          <X size={16} />
        </button>

        {/* Left Side: Summary Panel / Live Calculator */}
        <div className="w-full md:w-5/12 bg-dark-950 p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-dark-800/80">
          <div>
            <div className="flex items-center gap-2 text-gold-400 mb-6">
              <Calculator size={16} />
              <span className="text-[10px] font-sans tracking-[0.25em] uppercase font-semibold">Live Estate Configurator</span>
            </div>

            <h3 className="text-white font-serif text-xl tracking-wide uppercase mb-8">
              TerraForma <span className="text-gold-300 italic">Estimator</span>
            </h3>

            {/* Dynamic specs summaries */}
            <div className="space-y-4">
              <div className="border-l-2 border-dark-800 pl-3.5 py-1">
                <span className="text-[9px] text-stone-500 tracking-wider block uppercase">Selected Site Location</span>
                <span className="text-stone-300 text-xs font-medium font-sans">{selection.location}</span>
              </div>
              <div className="border-l-2 border-dark-800 pl-3.5 py-1">
                <span className="text-[9px] text-stone-500 tracking-wider block uppercase">Topographical Siting</span>
                <span className="text-stone-300 text-xs font-medium font-sans">{selection.terrainType}</span>
              </div>
              <div className="border-l-2 border-dark-800 pl-3.5 py-1">
                <span className="text-[9px] text-stone-500 tracking-wider block uppercase">Elemental Material</span>
                <span className="text-gold-400 text-xs font-semibold font-serif">{selection.material}</span>
              </div>
              <div className="border-l-2 border-dark-800 pl-3.5 py-1">
                <span className="text-[9px] text-stone-500 tracking-wider block uppercase">Total Planned Area</span>
                <span className="text-stone-300 text-xs font-medium font-sans">{selection.size.toLocaleString()} sq ft</span>
              </div>
            </div>
          </div>

          {/* Dynamic Budget Calculator Output */}
          <div className="mt-8 pt-6 border-t border-dark-800/60">
            <span className="text-[9px] text-stone-500 tracking-widest block uppercase mb-1">Estimated Build Cost</span>
            <div className="text-white font-serif text-2xl font-light tracking-wide flex items-baseline gap-1">
              <span className="text-gold-400 font-sans font-medium text-lg">$</span>
              {estimatedCost.toLocaleString(undefined, { maximumFractionDigits: 0 })}
              <span className="text-stone-500 text-xs font-sans tracking-wide ml-1">USD</span>
            </div>
            <p className="text-[9px] text-stone-600 leading-relaxed mt-2 uppercase">
              * Includes architectural design, shell materials, mechanical systems, & civil engineering prep.
            </p>
          </div>
        </div>

        {/* Right Side: Step Contents */}
        <div className="w-full md:w-7/12 p-8 md:p-10 flex flex-col justify-between">
          {!submitted ? (
            <>
              {/* Header Indicator */}
              <div className="flex items-center justify-between mb-8">
                <span className="text-stone-500 text-[10px] tracking-wider uppercase font-sans">
                  Step {step} of 4
                </span>
                <div className="flex gap-1">
                  {[1, 2, 3, 4].map((i) => (
                    <div
                      key={i}
                      className={`h-1 w-6 transition-colors duration-300 ${
                        i <= step ? 'bg-gold-400' : 'bg-dark-800'
                      }`}
                    />
                  ))}
                </div>
              </div>

              {/* Step 1: Location selection */}
              {step === 1 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white font-serif text-lg uppercase tracking-wide mb-1">Choose Location</h4>
                    <p className="text-stone-400 font-sans text-xs">Select the desert context where your custom estate will reside.</p>
                  </div>

                  <div className="space-y-3.5">
                    {[
                      { name: 'Scottsdale (Sonoran Foothills)', desc: 'Gentle rocky slopes, majestic saguaro cactuses.', t: 'Gentle Wash' },
                      { name: 'Carefree (Boulder Hillside)', desc: 'Extremely jagged boulder outcroppings, steep terrain.', t: 'Rocky Boulder Slope' },
                      { name: 'Tucson (High Basin)', desc: 'High elevation flat desert plains, massive thermal variation.', t: 'Flat Basin' },
                    ].map((loc) => (
                      <button
                        key={loc.name}
                        onClick={() => setSelection({ ...selection, location: loc.name, terrainType: loc.t })}
                        className={`w-full text-left p-4 border transition-all duration-300 cursor-pointer flex justify-between items-center ${
                          selection.location === loc.name
                            ? 'border-gold-400 bg-gold-400/5'
                            : 'border-dark-800 hover:border-stone-700 bg-dark-950/20'
                        }`}
                      >
                        <div>
                          <span className="text-white font-serif text-xs uppercase tracking-wide block mb-1">{loc.name}</span>
                          <span className="text-stone-500 font-sans text-[10px]">{loc.desc}</span>
                        </div>
                        {selection.location === loc.name && <Check size={14} className="text-gold-400" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 2: Build materials */}
              {step === 2 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white font-serif text-lg uppercase tracking-wide mb-1">Select Building Method</h4>
                    <p className="text-stone-400 font-sans text-xs">Different architectural methods yield distinctive textures & insulation values.</p>
                  </div>

                  <div className="space-y-3.5">
                    {[
                      { name: 'Rammed Earth', desc: 'Packed site-soil. Organic layers, extreme thermal mass.', rate: '$480/sq ft' },
                      { name: 'Raw Concrete & Limestone', desc: 'Brutalist, heavy block limestone pillars, centuries of endurance.', rate: '$520/sq ft' },
                      { name: 'Weathered Steel & Charred Cedar', desc: 'Sleek dark timbers charred by fire (Shou Sugi Ban) & rusting steel plates.', rate: '$490/sq ft' },
                    ].map((mat) => (
                      <button
                        key={mat.name}
                        onClick={() => setSelection({ ...selection, material: mat.name })}
                        className={`w-full text-left p-4 border transition-all duration-300 cursor-pointer flex justify-between items-center ${
                          selection.material === mat.name
                            ? 'border-gold-400 bg-gold-400/5'
                            : 'border-dark-800 hover:border-stone-700 bg-dark-950/20'
                        }`}
                      >
                        <div>
                          <div className="flex items-center gap-2 mb-1">
                            <span className="text-white font-serif text-xs uppercase tracking-wide block">{mat.name}</span>
                            <span className="text-[9px] text-gold-400 bg-gold-400/10 px-1.5 py-0.5 uppercase tracking-widest">{mat.rate}</span>
                          </div>
                          <span className="text-stone-500 font-sans text-[10px]">{mat.desc}</span>
                        </div>
                        {selection.material === mat.name && <Check size={14} className="text-gold-400" />}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Step 3: Footprint scale */}
              {step === 3 && (
                <div className="space-y-6">
                  <div>
                    <h4 className="text-white font-serif text-lg uppercase tracking-wide mb-1">Footprint Scale</h4>
                    <p className="text-stone-400 font-sans text-xs">Drag the scale below to configure target livable enclosed square footage.</p>
                  </div>

                  <div className="space-y-8 py-4">
                    <div className="flex justify-between text-xs text-stone-500 font-sans uppercase">
                      <span>Pavilion (2,500 SQFT)</span>
                      <span className="text-gold-400 font-bold">{selection.size.toLocaleString()} SQFT</span>
                      <span>Estate (8,000 SQFT)</span>
                    </div>

                    <input
                      type="range"
                      min={2500}
                      max={8000}
                      step={100}
                      value={selection.size}
                      onChange={(e) => setSelection({ ...selection, size: Number(e.target.value) })}
                      className="w-full h-1 bg-dark-800 rounded-lg appearance-none cursor-pointer accent-gold-400"
                    />

                    <div className="p-4 bg-dark-950/50 border border-dark-800/80 rounded-none flex items-start gap-3">
                      <Hammer size={16} className="text-gold-400 shrink-0 mt-0.5" />
                      <div>
                        <h5 className="text-white font-serif text-xs tracking-wider uppercase mb-1">Estimated Accommodations</h5>
                        <p className="text-stone-500 font-sans text-[10px] leading-relaxed">
                          At {selection.size.toLocaleString()} sq ft, this custom estate layout easily accommodates roughly {' '}
                          <span className="text-gold-300 font-semibold">{Math.round(selection.size / 1200)} bedrooms</span>, {' '}
                          <span className="text-gold-300 font-semibold">{Math.round(selection.size / 1000)} bathrooms</span>, multiple panoramic open terraces, and a dual-car negative-edge garage envelope.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {/* Step 4: Contact details to finalize request */}
              {step === 4 && (
                <form onSubmit={handleFormSubmit} className="space-y-4">
                  <div>
                    <h4 className="text-white font-serif text-lg uppercase tracking-wide mb-1">Finalize Configuration</h4>
                    <p className="text-stone-400 font-sans text-xs">Input your credentials below to generate a formal PDF layout and schedule terrain shadow analysis.</p>
                  </div>

                  <div className="space-y-3.5 pt-2">
                    <input
                      type="text"
                      required
                      placeholder="Your Full Name"
                      value={selection.name}
                      onChange={(e) => setSelection({ ...selection, name: e.target.value })}
                      className="w-full bg-dark-950 border border-dark-800 focus:border-gold-400 px-4 py-2.5 text-stone-300 text-xs focus:outline-none rounded-none"
                    />
                    <input
                      type="email"
                      required
                      placeholder="Your Email Address"
                      value={selection.email}
                      onChange={(e) => setSelection({ ...selection, email: e.target.value })}
                      className="w-full bg-dark-950 border border-dark-800 focus:border-gold-400 px-4 py-2.5 text-stone-300 text-xs focus:outline-none rounded-none"
                    />
                    <input
                      type="tel"
                      placeholder="Your Phone Number"
                      value={selection.phone}
                      onChange={(e) => setSelection({ ...selection, phone: e.target.value })}
                      className="w-full bg-dark-950 border border-dark-800 focus:border-gold-400 px-4 py-2.5 text-stone-300 text-xs focus:outline-none rounded-none"
                    />
                  </div>

                  <button
                    id="submit-calculation"
                    type="submit"
                    className="w-full py-3 bg-gold-400 hover:bg-gold-500 text-dark-950 font-sans text-xs tracking-[0.2em] font-bold uppercase transition-all duration-300 rounded-none cursor-pointer mt-4"
                  >
                    SUBMIT TO CHIEF ARCHITECT
                  </button>
                </form>
              )}

              {/* Navigation Actions */}
              <div className="flex items-center justify-between border-t border-dark-800/60 pt-6 mt-8">
                <button
                  disabled={step === 1}
                  onClick={handlePrev}
                  className="flex items-center gap-2 text-stone-500 hover:text-white text-[10px] tracking-widest uppercase disabled:opacity-20 cursor-pointer focus:outline-none"
                >
                  <ArrowLeft size={12} /> BACK
                </button>

                {step < 4 ? (
                  <button
                    onClick={handleNext}
                    className="flex items-center gap-2 px-5 py-2.5 bg-gold-400 hover:bg-gold-500 text-dark-950 text-[10px] tracking-widest uppercase font-bold cursor-pointer transition-all duration-300 focus:outline-none"
                  >
                    CONTINUE <ArrowRight size={12} />
                  </button>
                ) : (
                  <span className="text-[10px] text-gold-400 tracking-widest uppercase font-semibold flex items-center gap-1">
                    <Sparkles size={12} /> CONFIG COMPLETED
                  </span>
                )}
              </div>
            </>
          ) : (
            // Success State Screen within modal
            <div className="text-center py-6 flex flex-col items-center justify-center h-full">
              <div className="w-14 h-14 flex items-center justify-center border-2 border-gold-400 bg-gold-400/10 text-gold-400 rounded-full mb-6">
                <ShieldCheck size={28} strokeWidth={2} />
              </div>

              <span className="text-gold-400 font-sans text-[9px] tracking-[0.3em] uppercase block mb-1 font-semibold">
                BLUEPRINT BOOKLET INITIATED
              </span>

              <h4 className="text-white font-serif text-xl md:text-2xl font-light uppercase tracking-wide mb-3">
                Configuration Saved
              </h4>

              <p className="text-stone-300 font-sans text-xs leading-relaxed max-w-sm mb-6">
                Thank you, <span className="text-gold-300 font-semibold">{selection.name}</span>. 
                We have registered your custom configuration of a{' '}
                <span className="text-stone-400">{selection.size.toLocaleString()} sq ft</span>{' '}
                <span className="text-stone-400">{selection.material}</span> estate in Scottsdale. 
                Our design panel is reviewing the logistics.
              </p>

              <div className="flex gap-4">
                <button
                  onClick={handleReset}
                  className="px-5 py-2 border border-dark-800 hover:border-gold-400 text-stone-500 hover:text-gold-400 text-[9px] tracking-[0.2em] uppercase transition-colors rounded-none"
                >
                  CONFIGURE NEW STYLE
                </button>
                <button
                  onClick={onClose}
                  className="px-5 py-2 bg-gold-400 hover:bg-gold-500 text-dark-950 text-[9px] tracking-[0.2em] uppercase font-bold transition-all rounded-none"
                >
                  CLOSE PLANNERS
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

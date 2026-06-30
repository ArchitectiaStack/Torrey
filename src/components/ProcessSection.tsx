import { useState } from 'react';
import { ArrowRight, CheckCircle, Sliders, ArrowLeftRight } from 'lucide-react';
import { processSteps, ProcessStep } from '../data';
import { motion, AnimatePresence } from 'motion/react';

export default function ProcessSection() {
  const [activeStep, setActiveStep] = useState(0);
  const currentStep = processSteps[activeStep];

  return (
    <section id="process" className="bg-dark-900 py-24 border-t border-dark-800/40">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        {/* Title Block */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-20 items-end">
          <div className="lg:col-span-5">
            <span className="text-gold-400 font-sans text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
              OUR PROCESS
            </span>
            <h2 className="text-white font-serif text-3xl md:text-4xl font-light tracking-tight leading-tight">
              A Clear Path <br />
              <span className="italic font-normal text-gold-300">to Your Home</span>
            </h2>
          </div>
          <div className="lg:col-span-7">
            <p className="text-stone-400 font-sans text-xs md:text-sm leading-relaxed tracking-wide">
              Designing and building an estate in the high desert requires extreme scientific precision, 
              detailed project coordination, and absolute transparency. We have engineered a 5-step, comprehensive 
              workflow that keeps your project on-schedule, on-budget, and executed to museum-grade standards.
            </p>
          </div>
        </div>

        {/* Process Timeline Navigation Tabs */}
        <div className="relative mb-16 border-b border-dark-800/60 pb-8 overflow-x-auto">
          <div className="flex min-w-[700px] justify-between relative">
            {/* Horizontal Connect Line */}
            <div className="absolute left-0 right-0 top-1/2 h-[1px] bg-dark-800 -z-10" />
            <div
              className="absolute left-0 top-1/2 h-[1.5px] bg-gold-400 transition-all duration-500 -z-10"
              style={{
                width: `${(activeStep / (processSteps.length - 1)) * 100}%`,
              }}
            />

            {processSteps.map((step, idx) => (
              <button
                key={step.id}
                onClick={() => setActiveStep(idx)}
                className="flex flex-col items-center gap-3 bg-dark-900 px-4 focus:outline-none cursor-pointer group"
              >
                {/* Number Marker */}
                <div
                  className={`w-10 h-10 flex items-center justify-center border transition-all duration-500 rounded-none font-serif text-xs ${
                    idx === activeStep
                      ? 'border-gold-400 bg-gold-400 text-dark-950 font-bold scale-110 shadow-[0_0_15px_rgba(197,168,128,0.25)]'
                      : idx < activeStep
                      ? 'border-gold-400/60 bg-dark-950 text-gold-300'
                      : 'border-dark-800 bg-dark-950 text-stone-500 group-hover:border-stone-600 group-hover:text-stone-300'
                  }`}
                >
                  {step.step}
                </div>

                {/* Step Name */}
                <span
                  className={`font-sans text-[10px] tracking-[0.2em] uppercase font-medium transition-colors duration-300 ${
                    idx === activeStep
                      ? 'text-white'
                      : 'text-stone-500 group-hover:text-stone-300'
                  }`}
                >
                  {step.name}
                </span>
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Detail Card Container */}
        <div className="bg-dark-950/40 border border-dark-800/60 p-8 md:p-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentStep.id}
              initial={{ opacity: 0, x: 15 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -15 }}
              transition={{ duration: 0.3 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-12"
            >
              {/* Left Column: Description */}
              <div className="lg:col-span-7 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-gold-400 font-serif text-3xl font-light">{currentStep.step}</span>
                    <span className="w-6 h-[1px] bg-dark-800" />
                    <span className="text-gold-400 font-sans text-[10px] tracking-widest uppercase font-semibold">
                      ACTIVE PHASE
                    </span>
                  </div>
                  
                  <h3 className="text-white font-serif text-2xl md:text-3xl font-light tracking-wide uppercase mb-3">
                    {currentStep.name}: <span className="text-gold-300 italic font-normal">Our Methodology</span>
                  </h3>
                  
                  <p className="text-stone-300 font-sans text-xs md:text-sm leading-relaxed tracking-wide mb-6">
                    {currentStep.tagline}
                  </p>
                  
                  <p className="text-stone-400 font-sans text-xs md:text-sm leading-relaxed tracking-wide mb-8">
                    {currentStep.description}
                  </p>
                </div>

                {/* Arrow navigation buttons inside panel */}
                <div className="flex items-center gap-4 border-t border-dark-800/50 pt-8">
                  <button
                    disabled={activeStep === 0}
                    onClick={() => setActiveStep(activeStep - 1)}
                    className="p-2 border border-dark-800 hover:border-gold-400 text-stone-500 hover:text-gold-400 disabled:opacity-30 disabled:hover:border-dark-800 disabled:hover:text-stone-500 cursor-pointer transition-colors"
                    aria-label="Previous step"
                  >
                    <ArrowLeftRight size={14} className="rotate-180" />
                  </button>
                  <span className="text-[10px] text-stone-500 tracking-wider uppercase font-sans">
                    Step {activeStep + 1} of {processSteps.length}
                  </span>
                  <button
                    disabled={activeStep === processSteps.length - 1}
                    onClick={() => setActiveStep(activeStep + 1)}
                    className="p-2 border border-dark-800 hover:border-gold-400 text-stone-500 hover:text-gold-400 disabled:opacity-30 disabled:hover:border-dark-800 disabled:hover:text-stone-500 cursor-pointer transition-colors"
                    aria-label="Next step"
                  >
                    <ArrowLeftRight size={14} />
                  </button>
                </div>
              </div>

              {/* Right Column: Technical Blueprint Checklist */}
              <div className="lg:col-span-5 bg-dark-900 border border-dark-800/60 p-6 md:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 mb-6">
                    <Sliders size={14} className="text-gold-400" />
                    <h4 className="text-white font-serif text-xs tracking-wider uppercase">
                      Technical Deliverables
                    </h4>
                  </div>
                  
                  <ul className="space-y-4">
                    {currentStep.checklists.map((item, index) => (
                      <li key={index} className="flex items-start gap-3">
                        <CheckCircle size={15} className="text-gold-400 shrink-0 mt-0.5" strokeWidth={1.5} />
                        <span className="text-stone-300 font-sans text-xs md:text-sm leading-relaxed tracking-wide">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 pt-6 border-t border-dark-800/50">
                  <p className="text-stone-500 text-[9px] leading-relaxed tracking-wider font-sans uppercase">
                    🔒 All structural milestones are audited by an external third-party civil engineer.
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}

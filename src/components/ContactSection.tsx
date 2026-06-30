import React, { useState } from 'react';
import { Phone, Mail, MapPin, ArrowRight, Check, Send, ShieldAlert, Sparkles } from 'lucide-react';

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    projectType: 'Custom Home',
    landStatus: 'Own Land',
    budget: '$1.5M - $3M',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate server side transmission
    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1200);
  };

  return (
    <section
      id="contact"
      className="relative py-24 border-t border-dark-800 bg-dark-950 overflow-hidden"
    >
      {/* Twilight desert backdrop */}
      <div className="absolute inset-0 z-0">
        <div
          className="w-full h-full bg-cover bg-center opacity-15"
          style={{
            backgroundImage: "url('/src/assets/images/desert_contact_bg_1782757792195.jpg')",
          }}
        />
        {/* Gradients blending into the section top and bottom */}
        <div className="absolute inset-0 bg-gradient-to-t from-dark-950 via-dark-950/70 to-dark-950/95" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
          
          {/* Left Column: Direct info, phone, email, text */}
          <div className="lg:col-span-5">
            <span className="text-gold-400 font-sans text-xs tracking-[0.3em] uppercase block mb-3 font-semibold">
              LET'S BUILD SOMETHING ENDURING.
            </span>
            <h2 className="text-white font-serif text-3xl md:text-4xl lg:text-5xl font-light tracking-tight leading-tight mb-8">
              Start the <br />
              <span className="italic font-normal text-gold-300">Conversation</span>
            </h2>
            
            <p className="text-stone-300 font-sans text-xs md:text-sm leading-relaxed tracking-wide mb-12 max-w-md">
              Ready to begin your journey? We would love to hear about your vision. 
              Whether you already have blueprints, own a specific parcel, or are simply exploring ideas, 
              our lead architectural designer will help map out the potential.
            </p>

            {/* Direct Contact Links */}
            <div className="space-y-6">
              <a
                href="tel:4805550134"
                className="flex items-center gap-4 group/item w-fit focus:outline-none"
              >
                <div className="w-10 h-10 flex items-center justify-center border border-dark-800 group-hover/item:border-gold-400 text-stone-500 group-hover/item:text-gold-400 transition-colors">
                  <Phone size={15} />
                </div>
                <div>
                  <span className="text-[9px] text-stone-500 tracking-widest block uppercase">Call our Studio</span>
                  <span className="text-white font-sans text-sm tracking-wider font-semibold group-hover/item:text-gold-300 transition-colors">
                    480.555.0134
                  </span>
                </div>
              </a>

              <a
                href="mailto:hello@terraformaresidences.com"
                className="flex items-center gap-4 group/item w-fit focus:outline-none"
              >
                <div className="w-10 h-10 flex items-center justify-center border border-dark-800 group-hover/item:border-gold-400 text-stone-500 group-hover/item:text-gold-400 transition-colors">
                  <Mail size={15} />
                </div>
                <div>
                  <span className="text-[9px] text-stone-500 tracking-widest block uppercase">Email our directors</span>
                  <span className="text-white font-sans text-sm tracking-wider font-semibold group-hover/item:text-gold-300 transition-colors">
                    hello@terraformaresidences.com
                  </span>
                </div>
              </a>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 flex items-center justify-center border border-dark-800 text-stone-500">
                  <MapPin size={15} />
                </div>
                <div>
                  <span className="text-[9px] text-stone-500 tracking-widest block uppercase">Our Office Location</span>
                  <span className="text-white font-sans text-sm tracking-wider font-semibold">
                    Carefree, Arizona
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Custom interactive form / Submission Success Card */}
          <div className="lg:col-span-7 bg-dark-900/40 border border-dark-800/80 p-8 md:p-12 backdrop-blur-md">
            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Name */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-name" className="text-stone-400 text-[10px] tracking-widest uppercase font-medium">
                      Full Name *
                    </label>
                    <input
                      id="form-name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="e.g. Richard Marshall"
                      className="w-full bg-dark-950 border border-dark-800 focus:border-gold-400 px-4 py-3 text-stone-300 text-xs focus:outline-none rounded-none transition-colors"
                    />
                  </div>

                  {/* Email */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-email" className="text-stone-400 text-[10px] tracking-widest uppercase font-medium">
                      Email Address *
                    </label>
                    <input
                      id="form-email"
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="e.g. rich@marshall.com"
                      className="w-full bg-dark-950 border border-dark-800 focus:border-gold-400 px-4 py-3 text-stone-300 text-xs focus:outline-none rounded-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Phone */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-phone" className="text-stone-400 text-[10px] tracking-widest uppercase font-medium">
                      Phone Number
                    </label>
                    <input
                      id="form-phone"
                      type="tel"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="e.g. 480-555-0100"
                      className="w-full bg-dark-950 border border-dark-800 focus:border-gold-400 px-4 py-3 text-stone-300 text-xs focus:outline-none rounded-none transition-colors"
                    />
                  </div>

                  {/* Project Type */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-project-type" className="text-stone-400 text-[10px] tracking-widest uppercase font-medium">
                      Project Scope
                    </label>
                    <select
                      id="form-project-type"
                      value={formData.projectType}
                      onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                      className="w-full bg-dark-950 border border-dark-800 focus:border-gold-400 px-4 py-3 text-stone-300 text-xs focus:outline-none rounded-none transition-colors cursor-pointer"
                    >
                      <option value="Custom Home">Custom Estate Design + Build</option>
                      <option value="Renovation">Mid-Century Restoration</option>
                      <option value="Consulting">Land & Sitings Consultation</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {/* Land Status */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-land" className="text-stone-400 text-[10px] tracking-widest uppercase font-medium">
                      Land Status
                    </label>
                    <select
                      id="form-land"
                      value={formData.landStatus}
                      onChange={(e) => setFormData({ ...formData, landStatus: e.target.value })}
                      className="w-full bg-dark-950 border border-dark-800 focus:border-gold-400 px-4 py-3 text-stone-300 text-xs focus:outline-none rounded-none transition-colors cursor-pointer"
                    >
                      <option value="Own Land">I already own a lot / parcel</option>
                      <option value="Escrow">In escrow / under contract</option>
                      <option value="Searching">Looking for the perfect land</option>
                    </select>
                  </div>

                  {/* Budget */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="form-budget" className="text-stone-400 text-[10px] tracking-widest uppercase font-medium">
                      Target Budget
                    </label>
                    <select
                      id="form-budget"
                      value={formData.budget}
                      onChange={(e) => setFormData({ ...formData, budget: e.target.value })}
                      className="w-full bg-dark-950 border border-dark-800 focus:border-gold-400 px-4 py-3 text-stone-300 text-xs focus:outline-none rounded-none transition-colors cursor-pointer"
                    >
                      <option value="$1.0M - $1.5M">$1.0M - $1.5M USD</option>
                      <option value="$1.5M - $3.0M">$1.5M - $3.0M USD</option>
                      <option value="$3.0M - $5.0M">$3.0M - $5.0M USD</option>
                      <option value="$5.0M+">$5.0M+ USD</option>
                    </select>
                  </div>
                </div>

                {/* Message */}
                <div className="flex flex-col gap-1.5">
                  <label htmlFor="form-message" className="text-stone-400 text-[10px] tracking-widest uppercase font-medium">
                    Tell us about your project *
                  </label>
                  <textarea
                    id="form-message"
                    required
                    rows={4}
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Describe your architectural design vision, specific room requests, timeline, or geographic location details."
                    className="w-full bg-dark-950 border border-dark-800 focus:border-gold-400 px-4 py-3 text-stone-300 text-xs focus:outline-none rounded-none resize-none transition-colors"
                  />
                </div>

                {/* Button */}
                <button
                  id="submit-contact"
                  type="submit"
                  disabled={loading}
                  className="w-full py-4 bg-gold-400 hover:bg-gold-500 text-dark-950 font-sans text-xs tracking-[0.25em] font-bold uppercase transition-all duration-300 cursor-pointer flex items-center justify-center gap-3 disabled:opacity-50"
                >
                  {loading ? (
                    'TRANSMITTING PROTOCOLS...'
                  ) : (
                    <>
                      SUBMIT PROJECT INQUIRY <Send size={14} />
                    </>
                  )}
                </button>
              </form>
            ) : (
              // Styled Confirmation Success Card
              <div className="text-center py-8 px-4 flex flex-col items-center">
                <div className="w-16 h-16 flex items-center justify-center border-2 border-gold-400 bg-gold-400/10 text-gold-400 rounded-full mb-6">
                  <Check size={32} strokeWidth={2.5} />
                </div>
                
                <span className="text-gold-400 font-sans text-[10px] tracking-[0.3em] uppercase block mb-2 font-semibold">
                  TRANSMISSION COMPLETED
                </span>
                
                <h3 className="text-white font-serif text-2xl md:text-3xl font-light uppercase tracking-wide mb-4">
                  Inquiry Received
                </h3>
                
                <p className="text-stone-300 font-sans text-xs md:text-sm leading-relaxed tracking-wide max-w-md mb-8">
                  Thank you, <span className="text-gold-300 font-semibold">{formData.name}</span>. 
                  We have mapped your budget parameters (<span className="text-stone-400">{formData.budget}</span>) and project intent. 
                  Our lead design principal will contact you at <span className="text-stone-400 font-semibold">{formData.email}</span> within 24 business hours.
                </p>

                <div className="bg-dark-950/80 border border-dark-800/80 p-6 max-w-md text-left flex items-start gap-4">
                  <Sparkles size={18} className="text-gold-400 shrink-0 mt-0.5" />
                  <div>
                    <h4 className="text-gold-400 font-serif text-xs uppercase tracking-wider mb-1">Project Blueprint Initiated</h4>
                    <p className="text-stone-500 font-sans text-[10px] leading-relaxed">
                      We will compile custom architectural booklets, solar terrain shadow surveys, and similar completed reference case studies tailored to your budget and site conditions prior to our introductory call.
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => {
                    setSubmitted(false);
                    setFormData({
                      name: '',
                      email: '',
                      phone: '',
                      projectType: 'Custom Home',
                      landStatus: 'Own Land',
                      budget: '$1.5M - $3M',
                      message: '',
                    });
                  }}
                  className="mt-8 px-6 py-2.5 border border-dark-800 hover:border-gold-400 text-stone-500 hover:text-gold-400 font-sans text-[10px] tracking-[0.2em] uppercase transition-all duration-300 cursor-pointer"
                >
                  SUBMIT ANOTHER FORM
                </button>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
}

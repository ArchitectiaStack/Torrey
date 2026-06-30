import { useState, useEffect } from 'react';
import { Menu, X, ArrowRight } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface HeaderProps {
  onOpenInquiry: () => void;
}

export default function Header({ onOpenInquiry }: HeaderProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'ABOUT', href: '#about' },
    { name: 'SERVICES', href: '#services' },
    { name: 'RESIDENCES', href: '#residences' },
    { name: 'PROCESS', href: '#process' },
    { name: 'MATERIALS', href: '#materials' },
    { name: 'INQUIRE', href: '#contact' },
  ];

  return (
    <>
      <header
        id="app-header"
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? 'bg-dark-950/85 backdrop-blur-md border-b border-dark-800/60 py-4 shadow-xl'
            : 'bg-transparent py-6'
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
          {/* Logo */}
          <a
            id="header-logo"
            href="#"
            className="flex items-center gap-3 group focus:outline-none"
          >
            <div className="relative w-8 h-8 flex items-center justify-center">
              <div className="absolute inset-0 border-2 border-gold-400 rotate-45 transition-transform duration-700 group-hover:rotate-180" />
              <span className="text-gold-400 font-serif font-bold text-lg tracking-wider">T</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white font-serif font-bold text-sm md:text-base tracking-[0.2em] leading-none transition-colors duration-300 group-hover:text-gold-300">
                TORREY
              </span>
              <span className="text-[9px] text-stone-500 font-sans tracking-[0.35em] uppercase leading-relaxed mt-0.5">
                Residences
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav id="desktop-nav" className="hidden lg:flex items-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-stone-300 hover:text-gold-400 font-sans text-xs tracking-[0.2em] transition-colors duration-300 uppercase relative py-1 focus:outline-none focus:text-gold-400 after:content-[''] after:absolute after:bottom-0 after:left-0 after:w-full after:h-[1px] after:bg-gold-400 after:scale-x-0 after:origin-right after:transition-transform hover:after:scale-x-100 hover:after:origin-left"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <div className="hidden lg:block">
            <button
              id="cta-lets-build"
              onClick={onOpenInquiry}
              className="px-6 py-2.5 border border-gold-400/50 hover:border-gold-400 text-gold-400 hover:text-dark-950 hover:bg-gold-400 font-sans text-[11px] tracking-[0.2em] font-medium transition-all duration-500 focus:outline-none uppercase cursor-pointer rounded-none hover:shadow-[0_0_20px_rgba(197,168,128,0.25)]"
            >
              LET'S BUILD
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            id="mobile-menu-toggle"
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden text-stone-300 hover:text-gold-400 focus:outline-none p-1 cursor-pointer"
            aria-label="Toggle Menu"
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            id="mobile-drawer"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-40 bg-dark-950/98 backdrop-blur-xl lg:hidden flex flex-col justify-center px-8"
          >
            <div className="flex flex-col gap-8 text-center mt-12">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.name}
                  href={link.href}
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.05 }}
                  onClick={() => setIsOpen(false)}
                  className="text-stone-300 hover:text-gold-400 font-serif text-2xl tracking-[0.1em] transition-all duration-300"
                >
                  {link.name}
                </motion.a>
              ))}

              <motion.div
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: navLinks.length * 0.05 }}
                className="mt-8 flex justify-center"
              >
                <button
                  id="mobile-lets-build"
                  onClick={() => {
                    setIsOpen(false);
                    onOpenInquiry();
                  }}
                  className="flex items-center gap-3 px-8 py-3.5 bg-gold-400 text-dark-950 font-sans text-xs tracking-[0.2em] font-medium transition-all duration-300 focus:outline-none uppercase rounded-none"
                >
                  LET'S BUILD <ArrowRight size={14} />
                </button>
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

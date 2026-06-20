import React, { useState, useEffect } from "react";
import { Menu, X, Calendar } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HeaderProps {
  onStartProject: () => void;
  onScheduleCall: () => void;
}

export default function Header({ onStartProject, onScheduleCall }: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  // Nav Links
  const navLinks = [
    { name: "Home", id: "home" },
    { name: "Services", id: "services" },
    { name: "Portfolio", id: "portfolio" },
    { name: "Process", id: "process" },
    { name: "Testimonials", id: "testimonials" },
    { name: "About", id: "about" },
    { name: "Contact", id: "contact" },
  ];

  useEffect(() => {             
    // Scroll detection
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);

      // Determine active section based on scroll heights
      const scrollPos = window.scrollY + 120;
      for (const link of navLinks) {
        const el = document.getElementById(link.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          const top = rect.top + window.scrollY;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(link.id);
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const scrollToSection = (id: string) => {
    // 1. Instantly close mobile menu to prevent animation layout shifts from breaking scroll calculation
    setMobileMenuOpen(false);
    
    // 2. Schedule scroll to execute cleanly once layout has settled
    setTimeout(() => {
      const element = document.getElementById(id);
      if (element) {
        // Offset for sticky header
        const yOffset = -80;
        const rect = element.getBoundingClientRect();
        const y = rect.top + window.scrollY + yOffset;
        
        setActiveSection(id);
        window.scrollTo({ top: y, behavior: "smooth" });
      }
    }, 85);
  };

  return (
    <header
      className={`fixed top-0 left-0 w-full z-40 transition-all duration-500 font-sans ${
        isScrolled
          ? "bg-[#111111]/90 backdrop-blur-md border-b border-white/5 py-4"
          : "bg-transparent py-6"
      }`}
    >
      <div id="nav-container" className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        
        {/* LOGO AREA (Clean static logo reference from /public/logo.png) */}
        <div id="brand-logo-area" className="flex items-center gap-3">
          <div 
            onClick={() => scrollToSection("home")}
            className="cursor-pointer flex items-center leading-none"
          >
            <img
              src="/Photos/logo.png"
              alt="Startups By Saqib"
              referrerPolicy="no-referrer"
              className="h-14 sm:h-18 md:h-20 w-auto max-w-[200px] sm:max-w-[250px] md:max-w-[290px] object-contain select-none transition-transform duration-300 hover:scale-[1.03]"
            />
          </div>
        </div>

        {/* CENTER NAVIGATION LINKS (Desktop) */}
        <nav id="desktop-nav" className="hidden lg:flex items-center gap-10">
          {navLinks.map((link) => (
            <button
              id={`nav-link-${link.id}`}
              key={link.id}
              onClick={() => scrollToSection(link.id)}
              className={`relative py-1.5 text-[11px] uppercase tracking-[0.25em] font-semibold transition-colors cursor-pointer ${
                activeSection === link.id
                  ? "text-white"
                  : "text-neutral-400 hover:text-white opacity-70 hover:opacity-100"
              }`}
            >
              <span>{link.name}</span>
              {activeSection === link.id && (
                <motion.span
                  layoutId="activeIndicator"
                  className="absolute bottom-0 left-0 w-full h-[1px] bg-white rounded-none"
                  transition={{ type: "spring", stiffness: 350, damping: 30 }}
                />
              )}
            </button>
          ))}
        </nav>

        {/* RIGHT AREA ACTIONS */}
        <div id="nav-actions" className="hidden lg:flex items-center gap-4">
          <button
            id="btn-header-call"
            onClick={onScheduleCall}
            aria-label="Schedule a call"
            className="bg-white hover:bg-[#D9D9D9] text-black font-bold text-[11px] uppercase tracking-widest px-6 py-3 rounded-none shadow-md cursor-pointer transition-all flex items-center gap-1.5"
          >
            <Calendar className="w-3.5 h-3.5" />
            Schedule Call
          </button>
        </div>

        {/* MOBILE CONTROL HAMBURGER */}
        <div className="flex lg:hidden items-center gap-3">
          <button
            id="btn-mobile-hamburger"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="text-neutral-400 hover:text-white transition-colors p-1"
            aria-label="Menu Toggle"
          >
            {mobileMenuOpen ? <X className="w-6 h-6 border rounded-sm" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

      </div>

      {/* MOBILE POPUP MENU */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            className="lg:hidden bg-neutral-950 border-b border-neutral-900 w-full overflow-hidden absolute top-full left-0"
          >
            <div className="px-6 py-6 space-y-4 flex flex-col">
              {navLinks.map((link) => (
                <button
                  id={`mobile-nav-link-${link.id}`}
                  key={link.id}
                  onClick={() => scrollToSection(link.id)}
                  className={`text-left text-sm uppercase tracking-widest font-semibold py-2 border-b border-neutral-900/50 ${
                    activeSection === link.id ? "text-white" : "text-neutral-400"
                  }`}
                >
                  {link.name}
                </button>
              ))}

              <div className="pt-4 flex flex-col sm:flex-row gap-3">
                <button
                  id="btn-mobile-project"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onStartProject();
                  }}
                  className="flex-1 bg-neutral-900 text-white text-center font-bold text-xs uppercase tracking-wider py-3.5 rounded border border-neutral-800"
                >
                  Start Project
                </button>
                <button
                  id="btn-mobile-call"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onScheduleCall();
                  }}
                  className="flex-1 bg-white text-black text-center font-bold text-xs uppercase tracking-wider py-3.5 rounded"
                >
                  Schedule Call
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

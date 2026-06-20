import React, { useState, FormEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  Camera, 
  Sliders, 
  Tv, 
  Film, 
  Code, 
  ShoppingBag, 
  Boxes, 
  ArrowRight, 
  Calendar, 
  MessageSquare, 
  Mail, 
  Phone, 
  MapPin, 
  Facebook, 
  Instagram, 
  Linkedin, 
  Youtube, 
  Lock, 
  ChevronRight, 
  CheckCircle,
  Clock,
  Sparkles,
  Send,
  Loader2,
  Copy,
  Check
} from "lucide-react";
import confetti from "canvas-confetti";

import Header from "./components/Header";
import FloatingCamera from "./components/FloatingCamera";
import PremiumGallery from "./components/PremiumGallery";
import { StartProjectModal, ScheduleCallModal } from "./components/Modals";
import AboutSection from "./components/AboutSection";
import PortfolioGrid from "./components/PortfolioGrid";
import TestimonialSlider from "./components/TestimonialSlider";
import SocialMediaSection from "./components/SocialMediaSection";
import { servicesData } from "./data";
import { formatWhatsAppContact, triggerWhatsAppRedirect } from "./utils";
import AdminDashboard from "./components/AdminDashboard";

export default function App() {
  // Admin view state based on pathname
  const [isAdminView, setIsAdminView] = useState(() => {
    const paths = ["/admin", "/admin-panel", "/portal", "/saqib"];
    const currentPath = window.location.pathname.replace(/\/$/, "");
    return paths.includes(currentPath);
  });

  // Handle browser back/forward buttons
  React.useEffect(() => {
    const handlePopState = () => {
      const paths = ["/admin", "/admin-panel", "/portal", "/saqib"];
      const currentPath = window.location.pathname.replace(/\/$/, "");
      setIsAdminView(paths.includes(currentPath));
    };
    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  // Modal states
  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [scheduleModalOpen, setScheduleModalOpen] = useState(false);
  const [presetService, setPresetService] = useState("");

  // Quick Contact state
  const [contactName, setContactName] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactSubject, setContactSubject] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactLoading, setContactLoading] = useState(false);
  const [contactSuccess, setContactSuccess] = useState(false);
  const [contactError, setContactError] = useState("");
  const [contactMailtoUrl, setContactMailtoUrl] = useState("");
<<<<<<< HEAD
  const [contactCopied, setContactCopied] = useState(false);

  const handleCopyContactEmail = () => {
    const emailSubject = `Startups By Saqib - Contact: ${contactSubject}`;
    const emailBody = `Hi Saqib,\n\nI have reached out via your quick contact form:\n\nName: ${contactName}\nEmail: ${contactEmail}\nSubject: ${contactSubject}\n\nMessage:\n${contactMessage}`;
    const fullCopypasta = `Recipient: Startupsbysaqib@gmail.com\nSubject: ${emailSubject}\n\n${emailBody}`;
    
    navigator.clipboard.writeText(fullCopypasta)
      .then(() => {
        setContactCopied(true);
        setTimeout(() => setContactCopied(false), 2000);
      })
      .catch((err) => {
        console.error("Clipboard copy failed:", err);
      });
  };
=======
>>>>>>> 4acf74d83dec1259099b9dbb23f6dc9b5b9d9fad

  // Map icon strings to Lucide components
  const getServiceIcon = (iconName: string) => {
    switch (iconName) {
      case "Camera": return <Camera className="w-6 h-6 stroke-[1.2]" />;
      case "Sliders": return <Sliders className="w-6 h-6 stroke-[1.2]" />;
      case "Tv": return <Tv className="w-6 h-6 stroke-[1.2]" />;
      case "Film": return <Film className="w-6 h-6 stroke-[1.2]" />;
      case "Code": return <Code className="w-6 h-6 stroke-[1.2]" />;
      case "ShoppingBag": return <ShoppingBag className="w-6 h-6 stroke-[1.2]" />;
      case "Boxes": return <Boxes className="w-6 h-6 stroke-[1.2]" />;
      default: return <Boxes className="w-6 h-6 stroke-[1.2]" />;
    }
  };

  const handleOpenProjectModal = (serviceName = "") => {
    setPresetService(serviceName);
    setProjectModalOpen(true);
  };

  const handleLeadSubmitted = () => {
    // Lead successfully registered in the database
  };

  const handleContactSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!contactName.trim() || !contactEmail.trim() || !contactSubject.trim() || !contactMessage.trim()) {
      alert("Please populate all quick contact fields.");
      return;
    }

    setContactLoading(true);
    setContactError("");
    
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: contactName,
          email: contactEmail,
          subject: contactSubject,
          message: contactMessage,
        }),
      });

      const resData = await response.json();

      if (!resData.success) {
        setContactError(resData.error || "System was unable to submit your quick contact message.");
        setContactLoading(false);
        return;
      }

      setContactSuccess(true);
      confetti({
        particleCount: 120,
        spread: 70,
        origin: { y: 0.8 },
        colors: ["#ffffff", "#111111", "#d9d9d9"]
      });
      handleLeadSubmitted();

      // Open email backup window
      const emailSubject = `Startups By Saqib - Contact: ${contactSubject}`;
      const emailBody = `Hi Saqib,\n\nI have reached out via your quick contact form:\n\nName: ${contactName}\nEmail: ${contactEmail}\nSubject: ${contactSubject}\n\nMessage:\n${contactMessage}\n\nSent via startupsbysaqib.com direct mailto link`;
      const mailtoUrl = `mailto:Startupsbysaqib@gmail.com?subject=${encodeURIComponent(emailSubject)}&body=${encodeURIComponent(emailBody)}`;
      setContactMailtoUrl(mailtoUrl);
      
      // Best-effort automatic mailto redirection (might be blocked by sandboxes/iframes)
      try {
        window.location.href = mailtoUrl;
      } catch (err) {
        console.warn("Auto-redirected mailto blocked by browser security:", err);
      }

    } catch (err) {
      console.error(err);
      setContactError("System communication challenge sending contact details to the server.");
    } finally {
      setContactLoading(false);
    }
  };

  const triggerContactWhatsApp = () => {
    const text = formatWhatsAppContact({
      name: contactName,
      email: contactEmail,
      subject: contactSubject,
      message: contactMessage
    });
    triggerWhatsAppRedirect(text);
  };

  const handleScrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.scrollY + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  if (isAdminView) {
    return (
      <AdminDashboard 
        onBackToSite={() => {
          window.history.pushState({}, "", "/");
          setIsAdminView(false);
        }} 
      />
    );
  }

  return (
    <div className="bg-[#111111] min-h-screen text-white select-none selection:bg-white selection:text-black scroll-smooth">
      
      {/* Dynamic header navbar */}
      <Header 
        onStartProject={() => handleOpenProjectModal()} 
        onScheduleCall={() => setScheduleModalOpen(true)}
      />

      {/* 1. HERO SECTION (Split Layout) */}
      <section id="home" className="relative min-h-screen flex items-center justify-center pt-24 md:pt-32 overflow-hidden px-6 bg-[#111111]">
        {/* Subtle Background Textures */}
        <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-[0.03] select-none z-0">
          <div className="absolute top-1/4 left-0 text-[180px] sm:text-[300px] font-black -translate-x-1/3 sm:-translate-x-1/2 uppercase leading-none italic font-sans">
            Startups
          </div>
        </div>

        {/* Modern subtle ambient gradients in the corners */}
        <div className="absolute top-1/4 left-1/10 w-96 h-96 rounded-full bg-white/2 bg-glow blur-3xl pointer-events-none" />
        <div className="absolute bottom-1/4 right-1/10 w-[500px] h-[500px] rounded-full bg-neutral-900/30 blur-3xl pointer-events-none" />

        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center z-10 relative">
          
          {/* Hero Left Side: Luxury Typography of Cormorant Garamond & Plus Jakarta Sans */}
          <div className="lg:col-span-6 space-y-8 text-left">
            <div>
              <div className="mb-6 flex items-center space-x-4">
                <span className="h-px w-8 bg-white/30"></span>
                <span className="text-[10px] uppercase tracking-[0.4em] text-[#D9D9D9] font-mono">Premium Production Agency</span>
              </div>
              
              <h1 className="leading-[0.9] flex flex-col select-none text-left">
                <span className="block text-4xl sm:text-5xl font-light italic serif text-white opacity-90 font-serif">
                  Crafting
                </span>
                <span className="block text-4xl sm:text-6xl lg:text-7xl font-sans font-black uppercase tracking-tight text-[#F5F5F5] leading-none mt-2">
                  Extraordinary
                </span>
                <span className="block text-4xl sm:text-6xl lg:text-7xl font-sans font-bold uppercase tracking-tight leading-none mt-1.5 text-stroke-white text-transparent">
                  Experiences
                </span>
              </h1>
            </div>

<<<<<<< HEAD

=======
>>>>>>> 4acf74d83dec1259099b9dbb23f6dc9b5b9d9fad
            {/* Buttons: Conversion triggers */}
            <div className="mt-12 flex flex-col sm:flex-row gap-6">
              <button
                id="btn-hero-project"
                onClick={() => handleOpenProjectModal()}
                className="px-10 py-5 bg-white text-black text-xs font-bold uppercase tracking-widest shadow-2xl hover:bg-[#D9D9D9] transition-all cursor-pointer rounded-none active:scale-[0.98] flex items-center justify-center gap-2"
              >
                Start Project
                <ArrowRight className="w-4 h-4 text-black" />
              </button>

              <button
                id="btn-hero-portfolio"
                onClick={() => handleScrollToSection("portfolio")}
                className="px-10 py-5 border border-white/20 text-white text-xs font-bold uppercase tracking-widest hover:bg-white/10 transition-all cursor-pointer rounded-none active:scale-[0.98]"
              >
                View Portfolio
              </button>
            </div>
            
            {/* Quick Location / Campaign activity watermark */}
            <div className="pt-8 border-t border-white/5 flex items-center gap-8 text-[10px] font-mono text-neutral-500">
              <div className="flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
                <span>ACTIVE now: SBS Team</span>
              </div>
              <div>
                <span>EST. Lahore, PK</span>
              </div>
            </div>
          </div>

          {/* Hero Right Side: Animated 3D Floating Camera */}
          <div className="lg:col-span-6 flex items-center justify-center relative w-full min-h-[240px] sm:min-h-[290px] md:min-h-[340px] lg:min-h-[700px] mt-4 lg:mt-0">
            <FloatingCamera />

            {/* Floating Meta Info Widget */}
            <div className="absolute bottom-4 right-4 md:bottom-12 md:right-0 p-6 bg-white/5 border border-white/10 backdrop-blur-lg rounded-none z-30">
              <div className="flex items-center space-x-4">
                <div className="text-2xl font-bold font-sans">92%</div>
                <div className="text-[9px] uppercase tracking-widest opacity-60 leading-tight font-mono text-neutral-300">
                  Growth Rate For<br />Portfolio Clients
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* Modern Premium Production Gallery */}
      <PremiumGallery />

      {/* 2. SERVICES SECTION (Hover cards of all 8 capabilities with custom luxurious beige background and black shadow cards) */}
      <section id="services" className="pt-10 pb-24 md:pt-14 md:pb-32 bg-[#FAF8F5] text-[#111111] overflow-hidden font-sans border-b border-neutral-200">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Section Heading */}
          <div className="mb-16 md:mb-20 text-left">
            <h2 className="font-serif text-4xl md:text-5xl font-bold italic tracking-wide mt-2 text-neutral-900">
              Capabilities
            </h2>
            <p className="text-sm text-neutral-600 max-w-md mt-3 font-light">
              Crafting end-to-end bespoke visual, structural, and computational assets tailored for premier growth startups.
            </p>
          </div>

          {/* Services Dynamic Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {servicesData.map((ser) => (
              <div
                id={`service-card-${ser.id}`}
                key={ser.id}
                onClick={() => handleOpenProjectModal(ser.title)}
                className="group relative bg-[#111111] hover:bg-[#1a1a1a] text-white border border-neutral-900 rounded-xl p-6 flex flex-col justify-between min-h-[220px] transition-all duration-300 ease-out cursor-pointer hover:-translate-y-1.5 shadow-[0_15px_30px_rgba(0,0,0,0.22)] hover:shadow-[0_25px_50px_rgba(0,0,0,0.35)]"
              >
                <div className="space-y-4">
                  {/* Service Icon wrapper */}
                  <div className="w-12 h-12 bg-neutral-950 text-white rounded-lg flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors duration-300">
                    {getServiceIcon(ser.iconName)}
                  </div>

                  <div className="space-y-1">
                    <h3 className="font-serif text-xl tracking-wide font-bold italic group-hover:text-white text-neutral-200">
                      {ser.title}
                    </h3>
                    <p className="text-xs text-neutral-400 leading-relaxed font-light">
                      {ser.description}
                    </p>
                  </div>
                </div>

                {/* Micro prompt call-to-action */}
                <div className="mt-6 flex items-center justify-between text-[10px] font-mono tracking-widest uppercase text-neutral-500 group-hover:text-white transition-colors">
                  <span>Start Blueprint</span>
                  <ArrowRight className="w-3.5 h-3.5 transform group-hover:translate-x-1 transition-transform" />
                </div>

                {/* Sub-border corner accent lines for visual styling */}
                <div className="absolute top-0 right-0 w-2 h-2 border-t border-r border-neutral-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="absolute bottom-0 left-0 w-2 h-2 border-b border-l border-neutral-700 opacity-0 group-hover:opacity-100 transition-opacity" />
              </div>
            ))}
          </div>

        </div>
      </section>

      {/* 3. PORTFOLIO GRID CATALOGUE (Filters, Lightbox, Expand text) */}
      <PortfolioGrid onStartProject={handleOpenProjectModal} />

      {/* 4. PROCESS / HOW WE WORK ROADMAP SECTION */}
      <section id="process" className="pt-10 pb-24 md:pt-14 md:pb-32 bg-white font-sans border-b border-neutral-150 overflow-hidden text-[#111111]">
        <div className="max-w-7xl mx-auto px-6">
          
          {/* Header */}
          <div className="mb-16 md:mb-24 text-left">
<<<<<<< HEAD
            <h2 className="font-serif text-4xl md:text-5xl font-bold italic tracking-wide mt-2 text-[#111111]">
              How We Work
            </h2>
=======
            
            <h2 className="font-serif text-4xl md:text-5xl font-bold italic tracking-wide mt-2 text-[#111111]">
              How We Work
            </h2>
          
>>>>>>> 4acf74d83dec1259099b9dbb23f6dc9b5b9d9fad
          </div>

          {/* Timeline Grid layout */}
          <div className="relative grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12 pt-8">
            
            {/* Visual alignment line connecting steps in desktop */}
            <div className="hidden md:block absolute top-[64px] left-[5%] right-[5%] h-[1px] bg-black/10 z-0" />

            {/* Step 1: Discovery */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="space-y-4 group relative z-10 bg-[#FAF8F5] p-6 rounded-xl border border-neutral-200/70 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 ease-out cursor-pointer"
            >
              <div className="space-y-1">
                <span className="font-mono text-[9px] tracking-widest uppercase text-neutral-400 font-bold block mb-1">
                  Phase One
                </span>
                <h4 className="font-serif text-2xl tracking-wide font-bold italic text-[#111111]">
                  Discovery
                </h4>
                <p className="text-xs text-neutral-500 leading-relaxed font-light pt-1">
                  We deep-dive into your startup parameters, product targets, and conversion voids to map a precise creative and programmatic blueprint.
                </p>
              </div>
            </motion.div>

            {/* Step 2: Strategy */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="space-y-4 group relative z-10 bg-[#FAF8F5] p-6 rounded-xl border border-neutral-200/70 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 ease-out cursor-pointer"
            >
              <div className="space-y-1">
                <span className="font-mono text-[9px] tracking-widest uppercase text-neutral-400 font-bold block mb-1">
                  Phase Two
                </span>
                <h4 className="font-serif text-2xl tracking-wide font-bold italic text-[#111111]">
                  Strategy
                </h4>
                <p className="text-xs text-neutral-500 leading-relaxed font-light pt-1">
                  Aligning artdirection vectors and software stacks. We deliver wireframes and visual palettes for mood checkoff before entering active production.
                </p>
              </div>
            </motion.div>

            {/* Step 3: Production */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="space-y-4 group relative z-10 bg-[#FAF8F5] p-6 rounded-xl border border-neutral-200/70 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 ease-out cursor-pointer"
            >
              <div className="space-y-1">
                <span className="font-mono text-[9px] tracking-widest uppercase text-neutral-400 font-bold block mb-1">
                  Phase Three
                </span>
                <h4 className="font-serif text-2xl tracking-wide font-bold italic text-[#111111]">
                  Production
                </h4>
                <p className="text-xs text-neutral-500 leading-relaxed font-light pt-1">
                  Cameras roll, color grading timelines trigger, and developer hubs build. High fashion sets are constructed, and custom web frontends are coded.
                </p>
              </div>
            </motion.div>

            {/* Step 4: Delivery */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="space-y-4 group relative z-10 bg-[#FAF8F5] p-6 rounded-xl border border-neutral-200/70 shadow-sm hover:shadow-lg hover:-translate-y-1.5 transition-all duration-300 ease-out cursor-pointer"
            >
              <div className="space-y-1">
                <span className="font-mono text-[9px] tracking-widest uppercase text-neutral-400 font-bold block mb-1">
                  Phase Four
                </span>
                <h4 className="font-serif text-2xl tracking-wide font-bold italic text-[#111111]">
                  Delivery
                </h4>
                <p className="text-xs text-neutral-500 leading-relaxed font-light pt-1">
                  The handover. High-definition visuals are shared, and headless storefront repositories are pushed live, backed by sub-second loading setups.
                </p>
              </div>
            </motion.div>

          </div>

          {/* Quick process stats */}
          <div className="mt-12 md:mt-20 p-6 bg-neutral-50 border border-neutral-150 rounded-none flex flex-col md:flex-row items-center justify-between gap-6">
            <span className="text-sm font-serif font-light text-neutral-600">
              Need a priority, expedited 14-day production cycle?
            </span>
            <button
              id="btn-process-expedite"
              onClick={() => handleOpenProjectModal()}
              className="bg-[#111111] hover:bg-neutral-800 text-white font-bold text-xs uppercase tracking-wider px-5 py-3 rounded-none cursor-pointer transition-colors"
            >
              Expedite Project Proposal
            </button>
          </div>

        </div>
      </section>

      {/* 5. TESTIMONIALS SLIDER SECTION */}
      <TestimonialSlider />

      {/* 6. ABOUT US SECTION (Story, Mission, CEO photo) */}
      <AboutSection />

      {/* 7. SECURE BRAND SOCIAL MEDIA HUB PREVIEW */}
      <SocialMediaSection />

      {/* 8. CONTACT US QUICK FORM & TELEMETRIES SECTION */}
      <section id="contact" className="pt-10 pb-24 md:pt-14 md:pb-32 bg-neutral-950 text-white font-sans overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-20 items-stretch">
            
            {/* Left Side Column: Agency Info details */}
            <div className="lg:col-span-5 flex flex-col justify-between space-y-12">
              
              {/* Heading */}
              <div>
                <span className="font-mono text-[9px] tracking-[0.3em] uppercase text-neutral-400">
                  Launch Campaign
                </span>
                <h2 className="font-serif text-4xl md:text-5xl font-light tracking-wide mt-2">
                  Initiate Brief
                </h2>
                <p className="text-sm text-neutral-400 mt-3 font-light leading-relaxed">
                  Connect with the lead agency operators. Let’s calibrate your e-commerce conversion, visual aesthetics, or media assets.
                </p>
              </div>

              {/* Direct links */}
              <div className="space-y-6">
                
                <a 
                  id="link-contact-email"
                  href="mailto:Startupsbysaqib@gmail.com" 
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-10 h-10 border border-neutral-850 rounded-full flex items-center justify-center text-neutral-400 group-hover:bg-white group-hover:text-black group-hover:border-white transition-all">
                    <Mail className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">Email Address</span>
                    <span className="text-sm text-neutral-100 group-hover:underline font-light">Startupsbysaqib@gmail.com</span>
                  </div>
                </a>

                <a 
                  id="link-contact-wa"
                  href="https://wa.me/923390003337" 
                  target="_blank" 
                  rel="noopener noreferrer" 
                  className="flex items-center gap-4 group cursor-pointer"
                >
                  <div className="w-10 h-10 border border-neutral-850 rounded-full flex items-center justify-center text-neutral-400 group-hover:bg-green-500 group-hover:text-white group-hover:border-green-500 transition-all animate-fade-in">
                    <Phone className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">WhatsApp Line</span>
                    <span className="text-sm text-neutral-100 group-hover:underline font-light">+92 339 0003337</span>
                  </div>
                </a>

                <div className="flex items-center gap-4">
                  <div className="w-10 h-10 border border-neutral-850 rounded-full flex items-center justify-center text-neutral-400">
                    <MapPin className="w-4 h-4" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-[0.2em] text-neutral-500 block">Studio Location</span>
                    <span className="text-sm text-neutral-300 font-light">Lahore, Punjab, PK</span>
                  </div>
                </div>

              </div>

              {/* Social Media icons requested by the client */}
              <div className="space-y-4 pt-4 border-t border-neutral-900/40">
                <span className="text-[10px] font-mono uppercase tracking-widest text-neutral-500">Find Our Channels</span>
                <div className="flex gap-3">
                  {[
                    { id: "facebook", icon: <Facebook className="w-4 h-4" />, url: "https://facebook.com" },
                    { id: "instagram", icon: <Instagram className="w-4 h-4" />, url: "https://instagram.com" },
                    { id: "linkedin", icon: <Linkedin className="w-4 h-4" />, url: "https://linkedin.com" },
                    { id: "youtube", icon: <Youtube className="w-4 h-4" />, url: "https://youtube.com" }
                  ].map((soc) => (
                    <a
                      id={`social-icon-${soc.id}`}
                      key={soc.id}
                      href={soc.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-10 h-10 border border-neutral-850 hover:border-neutral-700 bg-neutral-900/20 hover:bg-white hover:text-black rounded-full flex items-center justify-center text-neutral-400 transition-all cursor-pointer"
                      title={`Connect on ${soc.id}`}
                    >
                      {soc.icon}
                    </a>
                  ))}
                  {/* Styled solid TikTok Icon */}
                  <a
                    id="social-icon-tiktok"
                    href="https://tiktok.com"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-10 h-10 border border-neutral-850 hover:border-neutral-700 bg-neutral-900/20 hover:bg-white hover:text-black rounded-full flex items-center justify-center text-neutral-400 text-xs font-mono font-extrabold uppercase transition-all cursor-pointer"
                    title="Connect on TikTok"
                  >
                    TK
                  </a>
                </div>
              </div>

            </div>

            {/* Right Side Column: Quick Contact form widget */}
            <div className="lg:col-span-7 bg-[#1c1c1c] border border-neutral-850/80 rounded-2xl p-6 md:p-8 flex flex-col justify-center">
              
              {!contactSuccess ? (
                <form onSubmit={handleContactSubmit} className="space-y-5">
                  <h3 className="font-serif text-2xl font-light text-neutral-200">
                    Quick Project Message
                  </h3>

                  {contactError && (
                    <div id="contact-error-panel" className="bg-red-950/45 border border-red-900/60 p-3 rounded-none text-red-400 text-[11px] flex items-center gap-2 leading-relaxed font-sans font-medium animate-pulse">
                      <span className="w-2 h-2 rounded-full bg-red-500 animate-ping flex-shrink-0" />
                      <span>{contactError}</span>
                    </div>
                  )}
                  
                  {/* Name field */}
                  <div className="space-y-1.5">
                    <label id="lbl-contact-name" className="block text-[11px] uppercase tracking-wider text-neutral-400">Full Name</label>
                    <input
                      id="input-contact-name"
                      type="text"
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs md:text-sm"
                      placeholder="Your Name"
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                    />
                  </div>

                  {/* Email & Subject */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label id="lbl-contact-email" className="block text-[11px] uppercase tracking-wider text-neutral-400">Email Address</label>
                      <input
                        id="input-contact-email"
                        type="email"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs md:text-sm"
                        placeholder="e.g. client@brand.com"
                        value={contactEmail}
                        onChange={(e) => setContactEmail(e.target.value)}
                      />
                    </div>
                    
                    <div className="space-y-1.5">
                      <label id="lbl-contact-subject" className="block text-[11px] uppercase tracking-wider text-neutral-400">Inquiry Subject</label>
                      <input
                        id="input-contact-subject"
                        type="text"
                        className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs md:text-sm"
                        placeholder="e.g. Web Dev / 3D Render"
                        value={contactSubject}
                        onChange={(e) => setContactSubject(e.target.value)}
                      />
                    </div>
                  </div>

                  {/* Message body */}
                  <div className="space-y-1.5">
                    <label id="lbl-contact-msg" className="block text-[11px] uppercase tracking-wider text-neutral-400">Brief Message</label>
                    <textarea
                      id="textarea-contact-msg"
                      rows={4}
                      className="w-full bg-neutral-950 border border-neutral-800 rounded-lg px-4 py-2.5 text-white placeholder-neutral-600 focus:outline-none focus:border-neutral-500 transition-colors text-xs md:text-sm resize-none"
                      placeholder="Highlight details about photo retouching timelines, campaign shoot directions, or Shopify feature blueprints..."
                      value={contactMessage}
                      onChange={(e) => setContactMessage(e.target.value)}
                    />
                  </div>

                  {/* Submissions trigger rows */}
                  <div className="pt-2 flex flex-col sm:flex-row gap-3">
                    <button
                      id="btn-contact-submit"
                      type="submit"
                      disabled={contactLoading}
                      className="flex-1 bg-white hover:bg-neutral-200 text-black font-semibold rounded-lg px-6 py-3 text-xs md:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors disabled:opacity-50"
                    >
                      {contactLoading ? (
                        <>
                          <Loader2 className="w-4.5 h-4.5 animate-spin" />
                          Booting Transmission...
                        </>
                      ) : (
                        <>
                          <Send className="w-4 h-4" />
                          Send Quick message
                        </>
                      )}
                    </button>

                    <button
                      id="btn-contact-wa"
                      type="button"
                      onClick={triggerContactWhatsApp}
                      className="bg-neutral-950 hover:bg-neutral-900 text-white border border-neutral-800 hover:border-green-800/60 font-semibold rounded-lg px-5 py-3 text-xs md:text-sm flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <MessageSquare className="w-4 h-4 text-green-400" />
                      Shoot via WhatsApp
                    </button>
                  </div>
                </form>
              ) : (
                /* Success Contact Card */
                <div className="text-center p-6 space-y-6">
                  <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    <CheckCircle className="w-6 h-6 stroke-[1.5]" />
                  </div>
                  <div className="space-y-1.5">
                    <h4 className="font-serif text-2xl font-light text-white">Transmission Prepared</h4>
                    <p className="text-xs text-neutral-400 max-w-sm mx-auto leading-relaxed">
                      Thank you, <span className="text-white font-medium">{contactName}</span>. Your details are saved in Saqib's startup database!
                    </p>
                    <p className="text-[10px] text-neutral-500 max-w-xs mx-auto leading-normal text-center">
                      *Note: If your local mail application didn't open automatically (which browsers block inside sandbox previews), you can instantly copy the pre-filled email draft or use WhatsApp.*
                    </p>
                  </div>

                  {/* Immediate Double Send fallback */}
<<<<<<< HEAD
                  <div className="p-4 bg-neutral-950 border border-neutral-850 rounded-xl space-y-3.5 max-w-sm mx-auto text-start">
                    <span className="font-mono text-[9px] text-neutral-500 tracking-widest uppercase block border-b border-neutral-900 pb-1.5">Direct Lead Mirror</span>
                    
                    <div>
                      <p className="text-[11px] text-neutral-400 leading-normal mb-2">
                        <strong>WhatsApp Option:</strong> Connect on WhatsApp instantly so Saqib replies to your questions in minutes.
                      </p>
                      <button
                        id="btn-success-contact-wa"
                        onClick={triggerContactWhatsApp}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold rounded-lg py-2 text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                      >
                        <MessageSquare className="w-3.5 h-3.5" />
                        Shoot via WhatsApp
                      </button>
                    </div>

                    <div className="pt-2 border-t border-neutral-900 space-y-2">
                      <p className="text-[11px] text-neutral-400 leading-normal">
                        <strong>Email Option:</strong> Deliver manually to <code className="text-neutral-300 font-mono">startupsbysaqib@gmail.com</code>:
                      </p>
                      <div className="flex flex-col sm:flex-row gap-1.5">
                        {contactMailtoUrl && (
                          <a
                            id="btn-success-contact-email-backup"
                            href={contactMailtoUrl}
                            className="flex-1 bg-neutral-900 hover:bg-neutral-850 text-neutral-300 border border-neutral-800 rounded-lg py-2 text-[10px] uppercase font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                            title="Open in your default email client (requires mail client installed on your computer)"
                          >
                            <Mail className="w-3.5 h-3.5 text-neutral-450" />
                            Open Draft App
                          </a>
                        )}
                        <button
                          id="btn-copy-contact-email-text"
                          type="button"
                          onClick={handleCopyContactEmail}
                          className="flex-1 bg-purple-950/45 hover:bg-purple-900 text-purple-200 border border-purple-900/60 rounded-lg py-2 text-[10px] uppercase font-bold tracking-wider flex items-center justify-center gap-1.5 cursor-pointer transition-all"
                          title="Click to copy fully filled email body to clipboard so you can paste it into web Gmail/Outlook directly."
                        >
                          {contactCopied ? (
                            <>
                              <Check className="w-3.5 h-3.5 text-emerald-400" />
                              Copied Draft!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3.5 h-3.5 text-purple-400" />
                              Copy Email Text
                            </>
                          )}
                        </button>
                      </div>
                    </div>
=======
                  <div className="p-4 bg-neutral-950 border border-neutral-850 rounded-xl space-y-3.5 max-w-sm mx-auto">
                    <span className="font-mono text-[9px] text-neutral-500 tracking-widest uppercase">Direct Lead Mirror</span>
                    <p className="text-[11px] text-neutral-400 leading-normal">
                      Connect on WhatsApp instantly so Saqib replies to your questions in minutes.
                    </p>
                    <button
                      id="btn-success-contact-wa"
                      onClick={triggerContactWhatsApp}
                      className="w-full bg-green-500 hover:bg-green-600 text-white font-semibold rounded-lg py-2 text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      Verify on WhatsApp Chat
                    </button>
                    {contactMailtoUrl && (
                      <a
                        id="btn-success-contact-email-backup"
                        href={contactMailtoUrl}
                        className="w-full bg-neutral-900 hover:bg-neutral-850 text-neutral-300 border border-neutral-800 rounded-lg py-2 text-xs flex items-center justify-center gap-2 cursor-pointer transition-colors font-semibold"
                      >
                        <Mail className="w-3.5 h-3.5 text-neutral-450" />
                        Draft Email (Backup Option)
                      </a>
                    )}
>>>>>>> 4acf74d83dec1259099b9dbb23f6dc9b5b9d9fad
                  </div>

                  <button
                    id="btn-reset-contact"
                    className="text-xs text-neutral-500 hover:text-white underline"
                    onClick={() => {
                      setContactSuccess(false);
                      setContactName("");
                      setContactEmail("");
                      setContactSubject("");
                      setContactMessage("");
                      setContactError("");
                    }}
                  >
                    Send another query
                  </button>
                </div>
              )}

            </div>

          </div>

        </div>
      </section>      {/* 8. FOOTER FOR REAL AGENCY LOOK */}
      <footer className="bg-black border-t border-white/5 text-neutral-400 font-sans py-16">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            
            {/* Column 1: Brand Info */}
            <div className="col-span-1 md:col-span-4 space-y-4">
              <div className="flex flex-col select-none leading-none">
                <span className="font-serif text-2xl font-bold tracking-wider text-white uppercase">
                  Saqib
                </span>
                <span className="font-mono text-[9px] text-neutral-500 tracking-[0.25em] uppercase mt-0.5">
                  Startups
                </span>
              </div>
              <p className="text-xs text-neutral-500 leading-relaxed font-light max-w-xs">
                Premium services agency curating high-fashion photography campaigns, custom API web engineering, and Shopify Theme 2.0 architectures for high-ticket startups.
              </p>
            </div>

            {/* Column 2: Quick Navigation */}
            <div className="col-span-1 md:col-span-2 space-y-3.5">
              <span className="font-mono text-[9px] tracking-widest text-[#D9D9D9] uppercase block">Company</span>
              <div className="flex flex-col gap-2 text-xs">
                {["Home", "About", "Services", "Process", "Portfolio", "Testimonials", "Contact"].map((sec) => (
                  <button
                    id={`footer-nav-${sec}`}
                    key={sec}
                    onClick={() => handleScrollToSection(sec.toLowerCase())}
                    className="hover:text-white text-left transition-colors cursor-pointer text-neutral-400 font-mono text-[10px] uppercase tracking-widest"
                  >
                    {sec}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 3: Capabilities list */}
            <div className="col-span-1 md:col-span-3 space-y-3.5">
              <span className="font-mono text-[9px] tracking-widest text-[#D9D9D9] uppercase block">Capabilities</span>
              <div className="flex flex-col gap-2 text-xs">
                {["Photoshoot Campaigning", "Fine Retouching (Photo)", "Video Shoot (RED Cinema)", "VFX & Video Editing", "NextJS/Vite Web Dev", "Shopify Setup Development", "3D Geometric Rendering"].map((cap) => (
                  <button
                    id={`footer-cap-${cap.replace(/\s+/g, "-")}`}
                    key={cap}
                    onClick={() => handleScrollToSection("services")}
                    className="hover:text-white text-left transition-colors cursor-pointer text-neutral-400 font-mono text-[10px] uppercase tracking-widest"
                  >
                    {cap}
                  </button>
                ))}
              </div>
            </div>

            {/* Column 4: Location details / admin shortcut lock */}
            <div className="col-span-1 md:col-span-3 space-y-4">
              <span className="font-mono text-[9px] tracking-widest text-[#D9D9D9] uppercase block">Brief Briefings</span>
              <p className="text-xs text-neutral-500 leading-relaxed font-light">
                Secure a priority positioning call directly with CEO Saqib to analyze visual branding.
              </p>
              <button
                id="btn-footer-call"
                onClick={() => setScheduleModalOpen(true)}
                className="bg-white hover:bg-[#D9D9D9] text-black text-[11px] font-bold uppercase tracking-widest px-5 py-3 rounded-none shadow-md transition-colors"
              >
                Schedule consultation
              </button>
            </div>

          </div>

          {/* Social Icons row (Footer) */}
          <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 text-xs text-neutral-600">
            <div className="flex items-center gap-2">
              <span className="font-light">© {new Date().getFullYear()} Startups By Saqib. Curated for growth startups.</span>
              <button
                id="btn-admin-terminal-footer"
                onClick={() => {
                  window.history.pushState({}, "", "/admin");
                  setIsAdminView(true);
                  window.scrollTo(0, 0);
                }}
                className="text-neutral-700 hover:text-neutral-500 flex items-center justify-center p-1 hover:bg-neutral-900 rounded cursor-pointer transition-colors"
                title="Open Administrative Console"
              >
                <Lock className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="flex gap-4">
              <a id="footer-terms" href="#" className="hover:text-neutral-400">Terms of Brief</a>
              <a id="footer-privacy" href="#" className="hover:text-neutral-400">Privacy Policy</a>
              <a id="footer-branding" href="#" className="hover:text-neutral-400">Fine Art License</a>
            </div>
          </div>

        </div>
      </footer>

      {/* MODALS GATEWAY */}
      <StartProjectModal
        isOpen={projectModalOpen}
        onClose={() => setProjectModalOpen(false)}
        presetService={presetService}
        onSuccess={handleLeadSubmitted}
      />

      <ScheduleCallModal
        isOpen={scheduleModalOpen}
        onClose={() => setScheduleModalOpen(false)}
        onSuccess={handleLeadSubmitted}
      />

    </div>
  );
}

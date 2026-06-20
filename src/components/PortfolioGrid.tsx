import React, { useState, MouseEvent, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ArrowLeft, ArrowRight, Expand, Sparkles, Send, ChevronLeft, ChevronRight } from "lucide-react";
import { portfolioData } from "../data";
import { PortfolioItem } from "../types";

interface PortfolioGridProps {
  onStartProject: (serviceName?: string) => void;
}

export default function PortfolioGrid({ onStartProject }: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<string>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollRef.current) {
      const scrollAmount = 240;
      scrollRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth"
      });
    }
  };

  // Categories list
  const categories = [
    "All",
    "Product Shoot",
    "Podcast Production",
    "Video Production",
    "Video Editing",
    "Web Development",
    "Shopify",
    "3D Animation",
    "Ads & Marketing"
  ];

  // Filter items
  const filteredItems = activeCategory === "All"
    ? portfolioData
    : portfolioData.filter(item => item.category === activeCategory);

  const openLightbox = (itemIndex: number) => {
    setLightboxIndex(itemIndex);
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const nextItem = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredItems.length);
    }
  };

  const prevItem = (e: MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredItems.length) % filteredItems.length);
    }
  };

  return (
    <section id="portfolio" className="pt-10 pb-24 md:pt-14 md:pb-32 bg-neutral-950 text-white font-sans overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="mb-12 md:mb-16 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div className="text-left">
            <h2 className="font-serif text-4xl md:text-5xl tracking-wide mt-2 text-white font-bold italic">
              Selected Studies
            </h2>
          </div>

          {/* Scrolling Categories container (highly responsive with horizontal scroll and desktop arrow navigation!) */}
          <div className="relative flex items-center gap-2 w-full lg:max-w-2xl select-none">
            {/* Left Scroll Button */}
            <button
              onClick={() => scroll("left")}
              className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition-all shrink-0 cursor-pointer active:scale-95"
              aria-label="Scroll Categories Left"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>

            {/* Scrolling Categories container */}
            <div 
              ref={scrollRef}
              className="flex gap-2.5 overflow-x-auto pb-2 pt-1 flex-nowrap w-full scroll-smooth [&::-webkit-scrollbar]:hidden"
              style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            >
              {categories.map((cat) => (
                <button
                  id={`btn-portfolio-cat-${cat.replace(/\s+/g, "-")}`}
                  key={cat}
                  onClick={() => {
                    setActiveCategory(cat);
                    setLightboxIndex(null);
                  }}
                  className={`flex-shrink-0 px-4 py-2 rounded-full text-xs font-semibold tracking-wide border transition-all cursor-pointer ${
                    activeCategory === cat
                      ? "bg-white border-white text-black"
                      : "bg-neutral-900 border-neutral-800 text-neutral-400 hover:border-neutral-600 hover:text-white"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {/* Right Scroll Button */}
            <button
              onClick={() => scroll("right")}
              className="hidden md:flex items-center justify-center w-8 h-8 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition-all shrink-0 cursor-pointer active:scale-95"
              aria-label="Scroll Categories Right"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Portfolio Masonry Grid */}
        <motion.div 
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, index) => (
              <motion.div
                id={`portfolio-card-${item.id}`}
                layout
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.4 }}
                key={item.id}
                onClick={() => openLightbox(index)}
                className="group relative cursor-pointer aspect-square bg-neutral-900 border border-neutral-900 hover:border-neutral-800 rounded-xl overflow-hidden shadow-lg transition-all"
              >
                {/* Visual Image */}
                <img
                  src={item.imageUrl}
                  alt={item.title}
                  loading="lazy"
                  className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                />

                {/* If it has a videoUrl, render a premium video element that autoplay loops on hover */}
                {item.videoUrl && (
                  <video
                    src={item.videoUrl}
                    muted
                    loop
                    playsInline
                    autoPlay
                    className="absolute inset-0 w-full h-full object-cover opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-neutral-900 pointer-events-none z-10"
                  />
                )}

                {/* Subtle Luxury Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent opacity-60 group-hover:opacity-85 transition-opacity duration-300 z-15" />

                {/* Card description overlay content */}
                <div className="absolute bottom-0 left-0 w-full p-5 flex flex-col justify-end transform translate-y-2 group-hover:translate-y-0 transition-transform duration-300 z-20">
                  <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400">
                    {item.category}
                  </span>
                  <h3 className="font-serif text-lg font-light text-white tracking-wide mt-1">
                    {item.title}
                  </h3>
                  <p className="text-[11px] text-neutral-400 line-clamp-1 opacity-0 group-hover:opacity-100 transition-opacity duration-300 font-light mt-1">
                    {item.description}
                  </p>
                  
                  <div className="flex items-center gap-1.5 mt-3 text-white text-[10px] font-mono tracking-wider uppercase opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <Expand className="w-3.5 h-3.5" />
                    <span>Expand Brief</span>
                  </div>
                </div>

                {/* Small luxury category tag at the top right */}
                <div className="absolute top-4 right-4 bg-black/50 backdrop-blur-md px-2.5 py-1 rounded-full border border-white/5 opacity-80 text-[8px] font-mono uppercase tracking-widest z-20 flex items-center gap-1.5">
                  {item.videoUrl && <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-pulse" />}
                  {item.category}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Fullscreen Luxury Lightbox Preview */}
        <AnimatePresence>
          {lightboxIndex !== null && (
            <div id="lightbox-overlay" className="fixed inset-0 z-50 flex items-center justify-center p-4">
              {/* Dark Glass Backdrop */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={closeLightbox}
                className="absolute inset-0 bg-black/95 backdrop-blur-md cursor-pointer"
              />

              {/* Lightbox Content Wrap */}
              <motion.div
                initial={{ scale: 0.95, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.95, opacity: 0 }}
                transition={{ duration: 0.3 }}
                className="relative max-w-5xl w-full bg-neutral-900 border border-neutral-800 rounded-2xl overflow-hidden shadow-2xl z-10 flex flex-col md:flex-row"
              >
                {/* Visual Area */}
                <div className="relative md:w-3/5 bg-black flex items-center justify-center aspect-video md:aspect-auto md:h-[500px]">
                  {filteredItems[lightboxIndex].videoUrl ? (
                    <video
                      src={filteredItems[lightboxIndex].videoUrl}
                      controls
                      autoPlay
                      loop
                      playsInline
                      className="w-full h-full object-contain max-h-[500px]"
                    />
                  ) : (
                    <img
                      src={filteredItems[lightboxIndex].imageUrl}
                      alt={filteredItems[lightboxIndex].title}
                      className="w-full h-full object-cover max-h-[500px]"
                    />
                  )}

                  {/* Absolute navigation arrows on overlay */}
                  <button
                    id="btn-lightbox-prev"
                    onClick={prevItem}
                    className="absolute left-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black text-white p-2.5 rounded-full border border-neutral-850 cursor-pointer transition-colors"
                  >
                    <ArrowLeft className="w-5 h-5" />
                  </button>

                  <button
                    id="btn-lightbox-next"
                    onClick={nextItem}
                    className="absolute right-4 top-1/2 -translate-y-1/2 bg-black/60 hover:bg-black text-white p-2.5 rounded-full border border-neutral-850 cursor-pointer transition-colors"
                  >
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>

                {/* Details Meta Area */}
                <div className="p-6 md:p-8 md:w-2/5 flex flex-col justify-between space-y-6">
                  {/* Close button inside panel */}
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[9px] uppercase tracking-widest text-neutral-400 flex items-center gap-1">
                      <Sparkles className="w-3 h-3" />
                      Client Project Spotlight
                    </span>
                    <button
                      id="btn-close-lightbox"
                      onClick={closeLightbox}
                      className="text-neutral-400 hover:text-white p-1 rounded-full hover:bg-neutral-800 transition-colors"
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-3">
                    <span className="bg-white/10 px-3 py-1 rounded-full border border-white/5 text-[9px] font-mono uppercase tracking-widest text-neutral-300">
                      {filteredItems[lightboxIndex].category}
                    </span>
                    <h3 className="font-serif text-2xl font-light tracking-wide text-white">
                      {filteredItems[lightboxIndex].title}
                    </h3>
                    <p className="text-neutral-400 text-xs md:text-sm leading-relaxed font-light">
                      {filteredItems[lightboxIndex].description}
                    </p>
                  </div>

                  {/* Immediate Lead-driving trigger */}
                  <div className="p-4 bg-neutral-950 border border-neutral-850 rounded-xl space-y-3.5 mt-auto">
                    <div>
                      <h4 className="text-[11px] font-mono tracking-widest uppercase text-neutral-400">
                        Convert Your startup Assets
                      </h4>
                      <p className="text-[11px] text-neutral-500 font-light mt-1">
                        Loved this design direction? Enlist our team to deploy matching assets formatted for your specific niches.
                      </p>
                    </div>

                    <button
                      id="btn-lightbox-inquire"
                      onClick={() => {
                        closeLightbox();
                        onStartProject(filteredItems[lightboxIndex].category);
                      }}
                      className="w-full bg-white hover:bg-neutral-200 text-black text-xs uppercase tracking-wider font-bold py-2.5 rounded-md flex items-center justify-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Send className="w-3.5 h-3.5" />
                      Inquire About This Style
                    </button>
                  </div>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

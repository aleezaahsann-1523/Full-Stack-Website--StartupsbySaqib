import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Heart, Star, Sparkles, Coffee, ChevronLeft, ChevronRight } from "lucide-react";

interface TimelineItem {
  id: string;
  title: string;
  date: string;
  images: string[];
  note: string;
  description: string;
  genre: string;
  position: {
    left: string;
    top: string;
    rotate: string;
    width: string;
  };
}

export default function AboutSection() {
  const [selectedItem, setSelectedItem] = useState<TimelineItem | null>(null);
  const [activeImgIndex, setActiveImgIndex] = useState<number>(0);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedItem) return;
    setActiveImgIndex((prev) => (prev + 1) % selectedItem.images.length);
  };

  const prevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (!selectedItem) return;
    setActiveImgIndex((prev) => (prev - 1 + selectedItem.images.length) % selectedItem.images.length);
  };

  // Expanded size from 145px to 175px (making them beautifully distinct and highly legible!)
  const polaroidWidthPx = 175;
  const polaroidHeightPx = 255;

  const items: TimelineItem[] = [
    {
      id: "first_response",
      title: "First Response to Love",
      date: "September 17th",
      genre: "Romantic Drama",
      images: [
        "https://images.unsplash.com/photo-1518895949257-7621c3c786d7?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1475721027785-f74eccf877e2?auto=format&fit=crop&w=500&q=80"
      ],
      note: "call 911, but not for me.",
      description: "A breathtaking medical-emergency-to-lovers dynamic, capturing the chaotic heartbeat of critical moments and the unexpected warmth of destiny in high-fidelity romantic prose.",
      position: {
        left: "4%",
        top: "8%",
        rotate: "rotate-[-2deg]",
        width: `${polaroidWidthPx}px`
      }
    },
    {
      id: "just_like_that",
      title: "Just Like That",
      date: "September 18th",
      genre: "Modern Cozy Vibe",
      images: [
        "https://images.unsplash.com/photo-1544947950-fa07a98d237f?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1511556532299-8f662fc26c06?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1506084868230-bb9d95c24759?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1519681393784-d120267933ba?auto=format&fit=crop&w=500&q=80"
      ],
      note: "Cozy fall layout.",
      description: "Celebrating Autumn details: tactile ceramic textures, warm coffee table setups, and the immediate click of souls under starlit canopies.",
      position: {
        left: "28%",
        top: "6%",
        rotate: "rotate-[3deg]",
        width: `${polaroidWidthPx}px`
      }
    },
    {
      id: "winging_it",
      title: "Winging It",
      date: "September 19th",
      genre: "Aesthetic Youth",
      images: [
        "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1529156069898-49953e39b3ac?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1490578474895-699cd4e2cf59?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1517457373958-b7bdd4587205?auto=format&fit=crop&w=500&q=80"
      ],
      note: "the start of something wild.",
      description: "An adventurous coming-of-age voyage that embraces messy margins, late night reflections, and the pure electric freedom of youth.",
      position: {
        left: "52%",
        top: "8%",
        rotate: "rotate-[-3deg]",
        width: `${polaroidWidthPx}px`
      }
    },
    {
      id: "young_love",
      title: "Young Love January",
      date: "September 19th",
      genre: "Seasonal Romance",
      images: [
        "https://images.unsplash.com/photo-1543269865-cbf427effbad?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1481145329124-747120a109d9?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1517263904838-7fa9ea434aa6?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1482531007909-192ac913980a?auto=format&fit=crop&w=500&q=80"
      ],
      note: "Already smells like Christmas.",
      description: "A snowy romantic design focusing on crisp pine smells, warm knitted blankets, and declarations that freeze in time.",
      position: {
        left: "76%",
        top: "5%",
        rotate: "rotate-[4deg]",
        width: `${polaroidWidthPx}px`
      }
    },
    {
      id: "learn_to_play",
      title: "Learn to Play",
      date: "September 20th",
      genre: "Sport Romance",
      images: [
        "https://images.unsplash.com/photo-1508098682722-e99c43a406b2?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1519766304817-4f37bda74a27?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1517649763962-0c623066013b?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1541252260730-0412e8e2108e?auto=format&fit=crop&w=500&q=80"
      ],
      note: "Playbook designs.",
      description: "A high-stakes campus story balancing vintage leather stadium sights, tactile playbook diagrams, and high energy competitive chemistry.",
      position: {
        left: "4%",
        top: "51%",
        rotate: "rotate-[3deg]",
        width: `${polaroidWidthPx}px`
      }
    },
    {
      id: "written_in_stars",
      title: "Written in the Stars",
      date: "September 21st",
      genre: "Cosmic Mystery",
      images: [
        "https://images.unsplash.com/photo-1506318137071-a8e063b4bec0?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1528459801416-a9e53bbf4e17?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1461360370896-922624d12aa1?auto=format&fit=crop&w=500&q=80"
      ],
      note: "cosmic mystery.",
      description: "A brilliant stardust-filled plot surrounding library ladders, stargazing platforms, and constellations that chart an ancient puzzle.",
      position: {
        left: "28%",
        top: "48%",
        rotate: "rotate-[-2deg]",
        width: `${polaroidWidthPx}px`
      }
    },
    {
      id: "last_coffee_shop",
      title: "The Last Coffee Shop",
      date: "September 22nd",
      genre: "Slice of Life",
      images: [
        "https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1481833761820-0509d3217039?auto=format&fit=crop&w=500&q=80"
      ],
      note: "Found this gem, best lattes ever.",
      description: "An immersive urban tale centering on retro golden lights, damp wooden boards, record players, and warm comforting coffee mugs.",
      position: {
        left: "52%",
        top: "50%",
        rotate: "rotate-[2deg]",
        width: `${polaroidWidthPx}px`
      }
    },
    {
      id: "final_chapter",
      title: "Final Chapter",
      date: "September 23rd",
      genre: "Classic Novelist",
      images: [
        "https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1455390582262-044cdead277a?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1516979187457-637abb4f9353?auto=format&fit=crop&w=500&q=80",
        "https://images.unsplash.com/photo-1513001900722-370f803f498d?auto=format&fit=crop&w=500&q=80"
      ],
      note: "classic storyteller.",
      description: "A beautiful exploration of vintage classic typewriter keys, dense stacked paper weights, dynamic ink stains, and an ending to remember forever.",
      position: {
        left: "76%",
        top: "47%",
        rotate: "rotate-[-4deg]",
        width: `${polaroidWidthPx}px`
      }
    }
  ];

  // Helper to dynamically calculate precise connecting pin positions on the white edges/borders
  // so that both the pins and the connection lines are guaranteed to NOT sit on top of the covers.
  const getPinDetails = (item: TimelineItem) => {
    const leftNum = parseFloat(item.position.left);
    const topNum = parseFloat(item.position.top);
    const wPct = (polaroidWidthPx / 1150) * 100;
    
    // safe center horizontally, and slightly down from the top edge
    return {
      x: leftNum + wPct / 2,
      y: topNum + 1.8,
    };
  };

  // Convert calculating function output to absolute percent strings for styling
  const p = (id: string) => {
    const item = items.find((i) => i.id === id);
    if (!item) return { x: "0%", y: "0%" };
    const { x, y } = getPinDetails(item);
    return { x: `${x}%`, y: `${y}%` };
  };

  return (
    <section 
      id="about" 
      className="py-16 md:py-24 bg-[#ebe8e3] text-neutral-900 border-t border-b border-neutral-300/80 overflow-hidden font-sans relative select-none"
    >
      {/* Intricately layered ambient studio paper grid textures */}
      <div className="absolute inset-0 opacity-[0.06] bg-[radial-gradient(#2d2112_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-b from-neutral-300/20 via-transparent to-neutral-400/20 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        
        {/* Intro branding editorial header */}
        <div className="text-center mb-12 max-w-2xl mx-auto">
          <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-neutral-500 font-bold block mb-2">
           
          </span>
          <h2 className="font-dm-serif text-3xl md:text-5xl text-neutral-900 font-bold tracking-tight">
            Our Journey
          </h2>
          <div className="w-12 h-[2px] bg-neutral-950/20 mx-auto my-3" />
          <p className="font-serif text-neutral-600 text-sm md:text-base italic leading-relaxed">
            Click on any Polaroid to explore the narrative chapters and raw design formulations that designed our creative story.
          </p>
        </div>

        {/* Elegant horizontal scroll notification cue for younger/smaller displays */}
        <div className="flex lg:hidden items-center justify-center gap-1.5 mb-6 text-neutral-500 font-mono text-[10px] tracking-widest uppercase select-none">
          <Sparkles className="w-3.5 h-3.5 animate-pulse text-violet-500" />
          <span>Swipe horizontally to explore board ↔</span>
        </div>

        {/* ------------------------------------------------------------- */}
        {/* PREMIUM UNIFIED RESPONSIVE EMBELLISHED CORK BOARD MAP */}
        {/* ------------------------------------------------------------- */}
        <div className="w-full overflow-x-auto scrollbar-thin scrollbar-thumb-neutral-300 scrollbar-track-transparent pb-3 cursor-grab active:cursor-grabbing snap-x">
          <div className="min-w-[1150px] w-[1150px] mx-auto relative h-[820px] bg-[#faf8f5] border-[12px] border-amber-900/10 rounded-2xl p-6 overflow-hidden shadow-[0_25px_60px_rgba(45,39,30,0.12)]">
            
            {/* Studio blueprint paper faint line drawing overlays */}
            <div className="absolute inset-0 opacity-[0.04] bg-[linear-gradient(to_right,#000_1px,transparent_1px),linear-gradient(to_bottom,#000_1px,transparent_1px)] [background-size:28px_28px] pointer-events-none" />

            {/* REALISTIC HAND-DRAWN SKETCH OVERLAYS, BRASS HARDWARE, AND ANNOTATIONS */}
            
            {/* Top Left spiral binder sketch line */}
            <div className="absolute left-[3%] top-[2%] select-none pointer-events-none opacity-40">
              <svg width="120" height="120" viewBox="0 0 100 100" fill="none" stroke="currentColor" className="text-neutral-400">
                <path d="M10 20 C40 5, 80 5, 90 30 C100 50, 40 80, 20 50 C2 20, 45 10, 70 35 C90 55, 60 90, 45 70" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
              </svg>
            </div>

            {/* Transparent adhesive textured green tapes holding parts onto board */}
            <div className="absolute left-[11%] bottom-[16%] w-20 h-5 bg-green-800/10 border-l border-r border-green-900/5 rotate-[-12deg] z-10 pointer-events-none" />

            {/* Cozy Cafe Coffee Mug sketching with vapor lines */}
            <div className="absolute left-[47%] bottom-[18%] select-none pointer-events-none opacity-40 flex flex-col items-center">
              <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-neutral-600">
                <path d="M17 8h1a4 4 0 1 1 0 8h-1M5 8h12v9a4 4 0 0 1-4 4H9a4 4 0 0 1-4-4V8z" strokeWidth="1.5" />
                <path d="M9 2c0 .5-.5 1-1 1s-1 .5-1 1M13 2c0 .5-.5 1-1 1s-1 .5-1 1" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </div>

            {/* Editorial constellation blueprint mapping near top-right corner */}
            <div className="absolute right-[22%] top-[10%] select-none pointer-events-none opacity-40 space-y-2">
              <div className="flex gap-4">
                <Star className="w-4 h-4 text-neutral-800 fill-neutral-800" />
                <Star className="w-5 h-5 text-neutral-800 fill-none rotate-12" />
              </div>
              <Star className="w-3 h-3 text-neutral-900 fill-neutral-800 ml-6" />
            </div>

            {/* Dencil hearts design stamps */}
            <div className="absolute right-[13%] top-[39%] select-none pointer-events-none opacity-70 flex flex-col gap-1">
              <Heart className="w-4 h-4 text-rose-800/80 fill-rose-800/20 self-end rotate-[15deg]" />
              <Heart className="w-3 h-3 text-neutral-800 fill-none -rotate-[10deg] ml-2" />
            </div>

            {/* Celestial Moon blueprint lines */}
            <div className="absolute right-[24%] top-[32%] select-none pointer-events-none opacity-40">
              <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" className="text-neutral-800">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" strokeWidth="1.5" fill="none"/>
              </svg>
            </div>

            {/* Translucent designer tape segment on Final Chapter layout top border */}
            <div className="absolute right-[10%] top-[56%] w-24 h-6 bg-yellow-600/10 border-l border-r border-yellow-700/5 rotate-[4deg] z-20 pointer-events-none" />

            {/* SVG PHYSICALLY EMBOSS-SHADOWED DELICATE SILK THREAD CONNECITONS (PLOTTED BEHIND CARDS AT Z-10) */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-10" style={{ filter: "drop-shadow(1px 2px 2px rgba(124, 58, 237, 0.25))" }}>
              {/* Chapter 1 to Chapter 2 */}
              <line x1={p("first_response").x} y1={p("first_response").y} x2={p("just_like_that").x} y2={p("just_like_that").y} className="stroke-violet-500/40" strokeWidth="1.5" strokeDasharray="3,3" strokeLinecap="round" />
              {/* Chapter 2 to Chapter 3 */}
              <line x1={p("just_like_that").x} y1={p("just_like_that").y} x2={p("winging_it").x} y2={p("winging_it").y} className="stroke-violet-500/40" strokeWidth="1.5" strokeDasharray="3,3" strokeLinecap="round" />
              {/* Chapter 3 to Chapter 4 */}
              <line x1={p("winging_it").x} y1={p("winging_it").y} x2={p("young_love").x} y2={p("young_love").y} className="stroke-violet-500/40" strokeWidth="1.5" strokeDasharray="3,3" strokeLinecap="round" />
              {/* Chapter 4 to Chapter 5 */}
              <line x1={p("young_love").x} y1={p("young_love").y} x2={p("learn_to_play").x} y2={p("learn_to_play").y} className="stroke-violet-500/30" strokeWidth="1.5" strokeDasharray="3,3" strokeLinecap="round" />
              {/* Chapter 5 to Chapter 6 */}
              <line x1={p("learn_to_play").x} y1={p("learn_to_play").y} x2={p("written_in_stars").x} y2={p("written_in_stars").y} className="stroke-violet-500/40" strokeWidth="1.5" strokeDasharray="3,3" strokeLinecap="round" />
              {/* Chapter 6 to Chapter 7 */}
              <line x1={p("written_in_stars").x} y1={p("written_in_stars").y} x2={p("last_coffee_shop").x} y2={p("last_coffee_shop").y} className="stroke-violet-500/40" strokeWidth="1.5" strokeDasharray="3,3" strokeLinecap="round" />
              {/* Chapter 7 to Chapter 8 */}
              <line x1={p("last_coffee_shop").x} y1={p("last_coffee_shop").y} x2={p("final_chapter").x} y2={p("final_chapter").y} className="stroke-violet-500/40" strokeWidth="1.5" strokeDasharray="3,3" strokeLinecap="round" />
            </svg>

            {/* ----------------- INTERACTIVE INDIVIDUAL POLAROIDS ----------------- */}
            {items.map((item, idx) => {
              const { x, y } = getPinDetails(item);

              return (
                <React.Fragment key={item.id}>
                  
                  {/* Connecting Safety Pin with realistic luxury steel look, dropping a realistic shadows (At Z-20 on top of card) */}
                  <div 
                    className="absolute z-20 pointer-events-none transition-transform duration-300 select-none pb-4"
                    style={{
                      left: `${x}%`,
                      top: `${y}%`,
                      transform: "translate(-50%, -40%) rotate(-12deg)"
                    }}
                  >
                    {/* SVG Safety Pin */}
                    <svg width="24" height="42" viewBox="0 0 24 40" fill="none" className="drop-shadow-[1px_2.5px_2px_rgba(45,39,30,0.38)]">
                      {/* Safety Pin Back pin needle strand */}
                      <path d="M9 29 L7.5 9" stroke="#94a3b8" strokeWidth="1.2" strokeLinecap="round" />
                      {/* Bottom coiled circular spring */}
                      <path d="M10.8 28.5 A 3.2 3.2 0 1 1 14.5 31 L8 8" stroke="#cbd5e1" strokeWidth="1.5" strokeLinecap="round" fill="none" />
                      <circle cx="13.2" cy="30" r="2.2" fill="#475569" />
                      {/* Main front clasp bar */}
                      <path d="M14.5 31 L14.8 11.5" stroke="#f1f5f9" strokeWidth="1.8" strokeLinecap="round" />
                      {/* Safety shield/clasp cap at top */}
                      <path d="M4.5 5.5 C4.5 3.5, 10.5 3.5, 12.5 5.5 L11 11.5 C11 12.5, 5 12.5, 4.5 11.5 Z" fill="#94a3b8" stroke="#64748b" strokeWidth="0.8" />
                      <rect x="5" y="4.5" width="6.2" height="4" rx="1" fill="#e2e8f0" />
                      {/* Glint on steel accent */}
                      <path d="M5.5 6.5 L8.5 6.5" stroke="#ffffff" strokeWidth="0.6" strokeLinecap="round" />
                    </svg>
                  </div>

                  {/* Polaroid Frame Container (Layered perfectly at Z-15, which is above lines (Z-10) yet under the safety pins (Z-20)) */}
                  <motion.div
                    id={`polaroid-${item.id}`}
                    style={{
                      left: item.position.left,
                      top: item.position.top,
                      width: item.position.width,
                      zIndex: 15
                    }}
                    whileHover={{ 
                      scale: 1.25, 
                      rotate: `${parseFloat(item.position.rotate.replace("rotate-[", "").replace("deg]", "")) * 0.3}deg`,
                      zIndex: 35,
                      boxShadow: "0 40px 70px rgba(45,39,30,0.35)"
                    }}
                    transition={{ type: "spring", stiffness: 350, damping: 22 }}
                    onClick={() => {
                      setSelectedItem(item);
                      setActiveImgIndex(0);
                    }}
                    className={`absolute ${item.position.rotate} bg-[#fdfdfb] p-3 pb-5 rounded-[4px] border border-stone-300 shadow-[0_12px_24px_rgba(0,0,0,0.06)] cursor-pointer transition-shadow duration-300 select-none hover:border-violet-600/25`}
                  >
                    {/* realistic torn washi tape overlay snippet on top center of outer paper */}
                    <div className="absolute top-[-9px] left-[32%] w-12 h-4.5 bg-yellow-105/20 backdrop-blur-[0.5px] border-l border-r border-yellow-250/15 rotate-[-1deg] rounded-sm pointer-events-none" />

                    {/* High Quality photographic content card */}
                    <div className="w-full aspect-[4/5] bg-stone-100 overflow-hidden rounded-[2px] relative mb-2.5 border border-stone-200/60">
                      <img 
                        src={item.images[0]} 
                        alt={item.title} 
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover grayscale-[15%] brightness-[96%] transition-all duration-500 hover:grayscale-0 hover:scale-105" 
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent pointer-events-none" />
                    </div>

                    {/* Elegant Chapter Indicator with style genre */}
                    <div className="flex items-center justify-between mb-1.5 border-b border-stone-200/60 pb-1">
                      <span className="text-[9px] font-mono font-bold text-violet-600 uppercase tracking-widest">
                        CHAPTER {idx + 1}
                      </span>
                      <span className="px-1.5 py-0.5 bg-violet-50 text-violet-600 text-[7.5px] font-mono font-bold rounded uppercase tracking-wider">
                        {item.genre}
                      </span>
                    </div>

                    {/* Fine Title stamp heading */}
                    <div className="text-[10px] font-mono font-bold tracking-widest text-neutral-800 uppercase line-clamp-1 mb-1">
                      {item.title}
                    </div>

                    {/* Elegant warm cursive written caption date */}
                    <div className="font-handwriting text-lg text-neutral-500 tracking-wide rotate-[-1.5deg]">
                      {item.date}
                    </div>
                  </motion.div>

                </React.Fragment>
              );
            })}

          </div>      </div>

        {/* ------------------------------------------------------------- */}
        {/* INTERACTIVE MODAL POPUP LAYER WITH SOPHISTICATED EDITORIAL LAYOUT */}
        {/* ------------------------------------------------------------- */}
        <AnimatePresence>
          {selectedItem && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-neutral-950/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
              onClick={() => setSelectedItem(null)}
            >
              <motion.div 
                initial={{ scale: 0.96, y: 15 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.96, y: 15 }}
                className="bg-[#faf8f5] rounded-2xl w-full max-w-2xl overflow-hidden shadow-[0_25px_60px_rgba(45,39,30,0.4)] border border-neutral-200 relative text-left"
                onClick={(e) => e.stopPropagation()}
              >
                {/* Sophisticated Circular Close Trigger */}
                <button
                  onClick={() => setSelectedItem(null)}
                  className="absolute right-4 top-4 w-9 h-9 rounded-full bg-black/5 hover:bg-black/10 text-neutral-700 flex items-center justify-center transition-colors cursor-pointer z-10"
                  aria-label="Close details"
                >
                  <X className="w-4 h-4" />
                </button>

                <div className="grid grid-cols-1 md:grid-cols-12">
                  
                  {/* Left Column: Polaroid high fidelity cover display (Multi-image slider) */}
                  <div className="md:col-span-5 bg-stone-100 aspect-[4/5] md:aspect-auto md:h-[380px] relative group overflow-hidden select-none">
                    <AnimatePresence mode="popLayout">
                      <motion.img 
                        key={activeImgIndex}
                        src={selectedItem.images[activeImgIndex]} 
                        alt={`${selectedItem.title} view ${activeImgIndex + 1}`} 
                        referrerPolicy="no-referrer"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="absolute inset-0 w-full h-full object-cover grayscale-[5%]" 
                      />
                    </AnimatePresence>
                    
                    <div className="absolute inset-0 bg-gradient-to-r from-black/30 via-transparent to-black/30 pointer-events-none" />
                    
                    {/* Left Carousel Arrow Button */}
                    <button
                      onClick={prevImage}
                      className="absolute left-2.5 top-1/2 -translate-y-1/2 z-25 w-8 h-8 rounded-full bg-white/75 hover:bg-white text-neutral-800 flex items-center justify-center transition-all shadow-[0_2px_8px_rgba(0,0,0,0.15)] cursor-pointer hover:scale-110 active:scale-95 animate-fade-in"
                      aria-label="Previous image"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>

                    {/* Right Carousel Arrow Button */}
                    <button
                      onClick={nextImage}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 z-25 w-8 h-8 rounded-full bg-white/75 hover:bg-white text-neutral-800 flex items-center justify-center transition-all shadow-[0_2px_8px_rgba(0,0,0,0.15)] cursor-pointer hover:scale-110 active:scale-95 animate-fade-in"
                      aria-label="Next image"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>

                    {/* Dot Pagination Indicators */}
                    <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex items-center gap-1.5 z-25 bg-black/40 backdrop-blur-[2px] px-2.5 py-1.5 rounded-full shadow-[0_1px_4px_rgba(0,0,0,0.2)]">
                      {selectedItem.images.map((_, i) => (
                        <button
                          key={i}
                          onClick={(e) => {
                            e.stopPropagation();
                            setActiveImgIndex(i);
                          }}
                          className={`w-1.5 h-1.5 rounded-full transition-all cursor-pointer ${
                            i === activeImgIndex ? "bg-white scale-125" : "bg-white/40 hover:bg-white/70"
                          }`}
                          aria-label={`Go to slide ${i + 1}`}
                        />
                      ))}
                    </div>

                    {/* Floating Counter Pin */}
                    <div className="absolute top-3 left-3 bg-neutral-900/60 backdrop-blur-[2px] text-white font-mono text-[9px] px-2 py-0.5 rounded tracking-widest uppercase">
                      {activeImgIndex + 1} / {selectedItem.images.length}
                    </div>
                  </div>

                  {/* Right Column: Premium textual details */}
                  <div className="md:col-span-7 p-6 sm:p-8 flex flex-col justify-between space-y-4">
                    <div className="space-y-3">
                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 bg-violet-100 text-violet-700 text-[9px] font-mono font-bold tracking-widest uppercase rounded">
                          {selectedItem.genre}
                        </span>
                        <span className="font-mono text-[9px] text-neutral-400 font-bold uppercase tracking-wider">
                          TIMELINE CHAPTER
                        </span>
                      </div>
                      
                      <h3 className="font-dm-serif text-2xl sm:text-3.5xl font-bold text-neutral-900 leading-tight">
                        {selectedItem.title}
                      </h3>
                      
                      <p className="font-mono text-[10px] text-violet-600 font-bold uppercase tracking-widest">
                        📅 DESIGNED ON: {selectedItem.date}
                      </p>

                      <div className="h-[1px] bg-stone-200 my-2" />

                      <p className="text-neutral-700 text-xs sm:text-sm leading-relaxed font-sans">
                        {selectedItem.description}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-stone-200 flex flex-col gap-3">
                      <p className="font-handwriting text-xl text-neutral-600 italic">
                        "{selectedItem.note}"
                      </p>
                      <button 
                        onClick={() => setSelectedItem(null)}
                        className="w-full md:w-auto self-start mt-1 px-6 py-3 bg-neutral-900 hover:bg-neutral-800 text-white font-mono text-[10px] uppercase tracking-widest transition-colors font-bold rounded-sm cursor-pointer"
                      >
                        CLOSE EXPLORER
                      </button>
                    </div>

                  </div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}

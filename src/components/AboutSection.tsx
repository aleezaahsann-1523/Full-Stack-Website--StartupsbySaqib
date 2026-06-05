import React from "react";
import { motion } from "motion/react";

export default function AboutSection() {
  return (
    <section 
      id="about" 
      className="py-12 md:py-16 bg-[#FAF8F5] text-neutral-900 border-t border-b border-neutral-200/60 overflow-hidden font-sans relative select-none"
    >
      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12">
        
        {/* UPPER GRID: TITLE & CORNER DETAILS */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6 md:gap-8 lg:gap-11 items-center">
          
          {/* Column 1: Dramatic Title with Handwritten Overlap */}
          <div className="md:col-span-5 relative py-4">
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="relative pr-4 block select-none"
            >
              <h2 className="font-serif text-6xl sm:text-7xl lg:text-[104px] font-light uppercase tracking-tight text-neutral-900 leading-[0.82] select-none">
                OUR
              </h2>
              <h2 className="font-serif text-6xl sm:text-7xl lg:text-[104px] font-light uppercase tracking-tight text-neutral-900 leading-[0.82] select-none mt-1">
                STORY
              </h2>
              
              {/* Cursive Overlying Hand signature styling mimicking the reference image precisely */}
              <div className="absolute top-[80%] left-[10%] sm:left-[30%] rotate-[-6deg] select-none z-10 pointer-events-none whitespace-nowrap">
                <span className="font-signature-fine text-5xl sm:text-6xl lg:text-[50px] text-[#606E54] tracking-wide block drop-shadow-sm font-normal">
                  startups by
                </span>
              </div>
              <div className="absolute bottom-[-18px] sm:bottom-[-22px]  top-[110%] left-[40%] sm:left-[40%] rotate-[-10deg] select-none z-10 pointer-events-none whitespace-nowrap">
                <span className="font-signature-fine text-2xl sm:text-3xl lg:text-[52px] text-[#606E54] tracking-wide block drop-shadow-sm font-normal">
                     Saqib
                   </span>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Date marker & Est. Details */}
          <div className="md:col-span-2 flex flex-col justify-start border-l border-neutral-300 pl-4 md:pl-6 py-1">
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="space-y-1"
            >
              <span className="text-xl font-light text-neutral-400 block pb-1">–</span>
              <span className="font-sans text-[10px] tracking-widest uppercase font-semibold text-neutral-500 block">
                When it all began
              </span>
              <span className="font-serif text-lg font-bold text-neutral-900 block leading-tight font-medium">
                02 May
              </span>
              <span className="font-serif text-lg font-bold text-neutral-900 block leading-tight font-medium">
                2024
              </span>
            </motion.div>
          </div>

          {/* Column 3: Square Photo (Aesthetic open book & details) */}
          <div className="md:col-span-3">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut" }}
              className="aspect-square w-full max-h-[180px] md:max-h-none overflow-hidden bg-neutral-100 rounded-[4px] shadow-sm relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&q=80&w=800" 
                alt="Minimalist design coffee and plans" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-neutral-900/5 transition-opacity group-hover:opacity-0" />
            </motion.div>
          </div>

          {/* Column 4: Short aesthetic block (right) */}
          <div className="md:col-span-2">
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.3 }}
            >
              <p className="font-serif text-base sm:text-lg italic text-[#525B44] leading-relaxed font-light text-right md:text-left">
                Technical scale, <br />
                creative freedom, <br />
                and absolute confidence.
              </p>
            </motion.div>
          </div>

        </div>

        {/* THIN HORIZONTAL DIVIDER */}
        <div className="border-t border-neutral-300/70 my-8 md:my-10" />

        {/* LOWER GRID: EXPERT PARAGRAPH & STUDIOS WORKSPACE LAYOUT */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-start">
          
          {/* Column 1: Manifesto Text Block */}
          <div className="lg:col-span-5 space-y-4">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-4"
            >
              <p className="font-serif text-base sm:text-lg italic text-[#525B44] leading-relaxed font-light">
                Every great brand starts with a vision. Ours began with a simple idea: to create something meaningful, something that makes a profound difference in the growth path of modern startups. We orchestrate exceptional design interfaces, headless systems, and high-conversion assets.
              </p>
              
              <p className="font-serif text-base sm:text-lg italic text-[#525B44] leading-relaxed font-light">
                We believe that premium development is never about compromises it is about carving away the redundant until only exquisite identity remains. We empower you to stand at the zenith of your industry.
              </p>
              
              <div className="pt-3 border-t border-neutral-200/60 inline-block pr-12">
                <p className="font-signature text-3xl text-neutral-900 block leading-none">
                  Saqib
                </p>
                <p className="font-mono text-[9px] text-neutral-400 uppercase tracking-widest mt-1">
                  Founder & Principal Creative
                </p>
              </div>
            </motion.div>
          </div>

          {/* Column 2: Wide Cinematic working environment photo */}
          <div className="lg:col-span-7">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: "easeOut", delay: 0.1 }}
              className="aspect-[16/10] sm:aspect-[16/9] w-full overflow-hidden bg-neutral-100 rounded-[4px] shadow-sm relative group"
            >
              <img 
                src="https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&q=80&w=1200" 
                alt="Creative studio and developer workspace environment" 
                className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-[1.02]"
              />
              <div className="absolute inset-0 bg-neutral-950/5 pointer-events-none" />
            </motion.div>
          </div>

        </div>

      </div>
    </section>
  );
}

import React from "react";
import { motion } from "motion/react";
import { Facebook, Check, Heart, MessageCircle, ExternalLink, Calendar, Users, Eye, Sparkles } from "lucide-react";

export default function SocialMediaSection() {
  return (
    <section 
      id="social-hub" 
      className="pt-10 pb-24 md:pt-14 md:pb-32 bg-[#0C0C0C] text-white border-t border-b border-neutral-900 overflow-hidden font-sans relative select-none"
    >
      {/* Subtle background grids and lights */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#111_1px,transparent_1px),linear-gradient(to_bottom,#111_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none opacity-40" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 rounded-full bg-white/[0.01] blur-3xl pointer-events-none" />
      <div className="absolute -bottom-12 right-10 w-[450px] h-[450px] rounded-full bg-neutral-900/40 blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 sm:px-8 lg:px-12 relative z-10">
        
        {/* UPPER TITLE DECK */}
        <div className="mb-16 md:mb-24 text-left">
          
          <h2 className="font-serif text-4xl md:text-5xl font-bold italic tracking-wide text-[#F5F5F5]">
            Social Channels
          </h2>
          <div className="h-[1px] w-12 bg-white/10 mt-4" />
        </div>


        {/* COMPREHENSIVE GRID: LOGO AREA (LEFT) vs UNIQUE SOCIAL CARDS (RIGHT) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* LEFT COLUMN: Large Brand Logo & Impact Statement */}
          <div className="lg:col-span-5 space-y-8 text-left">
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="space-y-6"
            >
              <div className="inline-flex items-center gap-2 bg-neutral-900/60 border border-white/5 py-1.5 px-3 rounded-full">
                <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
                <span className="text-[10px] font-mono text-neutral-400 uppercase tracking-widest font-semibold">CEO Saqib</span>
              </div>

              {/* Unique Enlarged Logo Representation */}
              <div className="pt-2">
                <div className="relative inline-block group">
                  {/* Outer subtle glow ring */}
                  <div className="absolute inset-x-0 -inset-y-2 bg-white/[0.02] rounded-2xl blur-xl group-hover:scale-105 transition-all duration-700" />
                  <img
                    src="/Photos/logo.png"
                    alt="Startups By Saqib"
                    referrerPolicy="no-referrer"
                    className="h-16 md:h-30 w-auto max-w-[280px] sm:max-w-[500px] object-contain select-none transition-transform duration-500 hover:scale-[1.02]"
                  />
                </div>
              </div>

              {/* Minimal text explaining presence */}
              <p className="text-sm md:text-base text-[#D9D9D9] font-light leading-relaxed max-w-md opacity-85 pt-3">
                Connecting high-fashion visual narratives, luxury photography masterclasses, and computational architectures across platforms. Follow our daily startup campaigns, behind-the-shoot chronicles, and structural insights from CEO Saqib.
              </p>

              <div className="pt-4 grid grid-cols-2 gap-4 max-w-sm">
                <div className="p-4 border border-neutral-900 bg-neutral-950/40 rounded-none">
                  <div className="text-xl font-bold font-mono tracking-tight text-white mb-0.5">250K+</div>
                  <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider">Monthly Views</div>
                </div>
                <div className="p-4 border border-neutral-900 bg-neutral-950/40 rounded-none">
                  <div className="text-xl font-bold font-mono tracking-tight text-[#FAF8F5] mb-0.5">100%</div>
                  <div className="text-[9px] font-mono text-neutral-500 uppercase tracking-wider">Active Stream</div>
                </div>
              </div>
            </motion.div>
          </div>

          {/* RIGHT COLUMN: Interactive High-Fidelity Profile Deck (TikTok & Facebook Screenshots) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            
            {/* TIKTOK UNIQUE PROFILE CARD SCREENSHOT */}
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative rounded-2xl bg-black border border-neutral-850/80 p-5 flex flex-col justify-between overflow-hidden shadow-2xl hover:border-neutral-700 transition-all duration-500 group select-none min-h-[460px]"
            >
              {/* Glass subtle grid light */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-500/[0.02] rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-cyan-500/[0.02] rounded-full blur-2xl pointer-events-none" />

              {/* Header notches / phone framework style */}
              <div className="flex items-center justify-between pb-4 border-b border-white/5 text-[9px] font-mono text-neutral-500 uppercase tracking-widest leading-none">
                <div className="flex items-center gap-1">
                  <span className="w-1.5 h-1.5 bg-red-500 rounded-full animate-ping shrink-0" />
                  <span>@startupsbysaqib</span>
                </div>
                
              </div>

              {/* Profile Details Area */}
              <div className="pt-5 space-y-4">
                <div className="flex items-center gap-4">
                  {/* Round Premium Avatar */}
                  <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-cyan-400 via-[#111111] to-red-400 animate-spin-slow">
                    <img
                      src="/Photos/white logo.jpg"
                      alt="Saqib CEO Avatar"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full border border-black"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold tracking-wide text-white flex items-center gap-1.5">
                      Startups by Saqib
                      <span className="inline-flex items-center justify-center w-3.5 h-3.5 bg-cyan-500 text-black rounded-full text-[7px] font-black">
                        ✓
                      </span>
                    </h4>
                    <p className="text-[10px] text-neutral-400 font-mono tracking-tight">@startupsbysaqib</p>
                   
                  </div>
                </div>

                {/* Follower Stats Row */}
                <div className="grid grid-cols-3 gap-2 py-3.5 px-3 bg-neutral-950/70 border border-white/5 rounded-xl text-center">
                  <div>
                    <div className="text-xs font-bold font-mono text-white">22.2K</div>
                    <div className="text-[8px] text-neutral-500 uppercase tracking-widest font-mono">Followers</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold font-mono text-white">284K</div>
                    <div className="text-[8px] text-neutral-500 uppercase tracking-widest font-mono">Likes</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold font-mono text-white">186</div>
                    <div className="text-[8px] text-neutral-500 uppercase tracking-widest font-mono">Videos</div>
                  </div>
                </div>
              </div>

              {/* Mock visual post snapshot showcasing the generated asset */}
              <div className="mt-4 relative rounded-xl overflow-hidden aspect-[4/3] bg-neutral-900 border border-white/5 group-hover:border-neutral-800 transition-colors">
                <img
                  src="/Photos/Tiktok.jpeg"
                  alt="TikTok Live Post Production"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Floating stat overlay widgets simulating app */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[9px] font-mono text-white/9次 opacity-90">
                  <span className="bg-black/60 px-2 py-1 rounded backdrop-blur-md border border-white/5 flex items-center gap-1">
                    <Eye className="w-2.5 h-2.5" /> 1.7M views
                  </span>
                  <span className="bg-black/60 px-2 py-1 rounded backdrop-blur-md border border-white/5 flex items-center gap-1">
                    <Heart className="w-2.5 h-2.5 text-red-500 fill-red-500" /> 36K
                  </span>
                </div>
              </div>

              {/* Call to action button */}
              <div className="pt-5 mt-auto">
                <a
                  href="https://www.tiktok.com/@startupsbysaqib?_r=1&_t=ZS-96vjqAaBePy"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-white hover:bg-neutral-200 text-black rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 select-none cursor-pointer transition-all active:scale-[0.98]"
                >
                  <span>Launch TikTok</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

            {/* FACEBOOK UNIQUE PROFILE CARD SCREENSHOT */}
            <motion.div
              initial={{ opacity: 0, y: 45 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.15 }}
              className="relative rounded-2xl bg-black border border-neutral-850/80 p-5 flex flex-col justify-between overflow-hidden shadow-2xl hover:border-neutral-700 transition-all duration-500 group select-none min-h-[460px]"
            >
              {/* Glass subtle grid light */}
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/[0.02] rounded-full blur-2xl pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-32 h-32 bg-indigo-500/[0.02] rounded-full blur-2xl pointer-events-none" />

              {/* Header notches / phone framework style */}
              <div className="flex items-center justify-between pb-4 border-b border-white/5 text-[9px] font-mono text-neutral-500 uppercase tracking-widest leading-none">
                <div className="flex items-center gap-1">
                  <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shrink-0" />
                  <span>Facebook Creator</span>
                </div>
              
              </div>

              {/* Profile Details Area */}
              <div className="pt-5 space-y-4">
                <div className="flex items-center gap-4">
                  {/* Round Premium Avatar */}
                  <div className="w-16 h-16 rounded-full p-[2px] bg-gradient-to-tr from-blue-500 via-[#111111] to-indigo-500 animate-spin-slow">
                    <img
                      src="/Photos/white logo.jpg"
                      alt="Saqib CEO Avatar"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover rounded-full border border-black"
                    />
                  </div>
                  <div>
                    <h4 className="text-sm font-semibold tracking-wide text-white flex items-center gap-1.5">
                      Saqib Jamil
                      <span className="inline-flex items-center justify-center w-3.5 h-3.5 bg-blue-500 text-white rounded-full text-[7px] font-black">
                        ✓
                      </span>
                    </h4>
                    
                    <p className="text-[11px] text-neutral-300 mt-1 font-light leading-snug">Entrepreneur</p>
                  </div>
                </div>

                {/* Follower Stats Row */}
                <div className="grid grid-cols-3 gap-2 py-3.5 px-3 bg-neutral-950/70 border border-white/5 rounded-xl text-center">
                  <div>
                    <div className="text-xs font-bold font-mono text-white">4.3K</div>
                    <div className="text-[8px] text-neutral-500 uppercase tracking-widest font-mono">Followers</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold font-mono text-white">533</div>
                    <div className="text-[8px] text-neutral-500 uppercase tracking-widest font-mono">Following</div>
                  </div>
                  <div>
                    <div className="text-xs font-bold font-mono text-white">708</div>
                    <div className="text-[8px] text-neutral-500 uppercase tracking-widest font-mono">Posts</div>
                  </div>
                </div>
              </div>

              {/* Mock visual post snapshot showcasing the generated asset */}
              <div className="mt-4 relative rounded-xl overflow-hidden aspect-[4/3] bg-neutral-900 border border-white/5 group-hover:border-neutral-800 transition-colors">
                <img
                  src="/Photos/Facebook.png"
                  alt="Facebook Live Workspace post"
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                
                {/* Floating stat overlay widgets simulating app */}
                <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[9px] font-mono text-white/90 opacity-90">
                  <span className="bg-black/60 px-2 py-1 rounded backdrop-blur-md border border-white/5 flex items-center gap-1">
                    <Users className="w-2.5 h-2.5 text-blue-400" /> Active Community
                  </span>
                  <span className="bg-black/60 px-2 py-1 rounded backdrop-blur-md border border-white/5 flex items-center gap-1">
                    <Heart className="w-2.5 h-2.5 text-red-500 fill-red-500" /> 1.1K likes
                  </span>
                </div>
              </div>

              {/* Call to action button */}
              <div className="pt-5 mt-auto">
                <a
                  href="https://www.facebook.com/share/1CWLtzsPT1/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 px-4 bg-transparent border border-white/20 hover:bg-white hover:text-black hover:border-white text-white rounded-xl text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 select-none cursor-pointer transition-all active:scale-[0.98]"
                >
                  <span>Launch Facebook</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

          </div>

        </div>

      </div>
    </section>
  );
}

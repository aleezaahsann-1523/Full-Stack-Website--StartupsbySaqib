import React, { useState } from "react";
import { motion } from "motion/react";

interface FallbackImageProps {
  src: string;
  fallbackSrc: string;
  alt?: string;
  className?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  [key: string]: any;
}

function FallbackImage({ src, fallbackSrc, alt, className, ...props }: FallbackImageProps) {
  const [imgSrc, setImgSrc] = useState(src);
  const [hasFailed, setHasFailed] = useState(false);

  return (
    <img
      src={imgSrc}
      alt={alt}
      className={className}
      onError={() => {
        if (!hasFailed) {
          setHasFailed(true);
          setImgSrc(fallbackSrc);
        }
      }}
      {...props}
    />
  );
}

export default function PremiumGallery() {
  // Local uploaded images mapping from the public/photos folder
  const images = {
    leftVertical: "/photos/IMG_8351.jpg",
    topCenterSmall: "/photos/IMG_8353.jpg",
    mainCenterLarge: "/photos/Office.png",
    rightVertical: "/photos/IMG_8357.jpg",
    bottomCenter: "/photos/IMG_8361.jpg",
    bottomRight: "/photos/IMG_8366.jpg"
  };

  // High-fidelity fallback images matching NextSpace design concept
  const fallbacks = {
    leftVertical: "Photos/Stairs.jpg",
    topCenterSmall: "Photos/systems.jpg",
    mainCenterLarge: "Photos/Office img.png",
    rightVertical: "Photos/infinity 2.jpg",
    bottomCenter: "/Photos/Infinity wall.jpg",
    bottomRight: "/Photos/sitting.jpg"
  };

  return (
    <section id="nextspace-interactive-collage" className="bg-[#f8f8f6] pt-24 pb-10 overflow-hidden relative select-none font-sans">
      <div className="max-w-7xl mx-auto px-6">

        {/* Desktop Sophisticated Editorial Asymmetric Canvas */}
        <div className="relative h-[610px] w-[1168px] mx-auto hidden lg:block">

          {/* Large Quote / Manifesto Text - Placed elegantly in the upper left corner */}
          <motion.div 
            id="nextspace-manifesto"
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 1.2, ease: "easeOut" }}
            className="absolute left-0 top-0 max-w-[340px] z-20 space-y-3"
          >
            <div className="w-8 h-[2px] bg-neutral-900/30 mb-2"></div>
            <p className="font-dm-serif text-[22px] italic text-neutral-900 leading-[1.6] tracking-tight">
              "At NextSpace, we are passionate about creating exceptional
              interior and designs that elevate lifestyles and enrich
              experiences."
            </p>
          </motion.div>

          {/* Left Large Vertical Photo with smooth hover and subtle shadow - Wider! */}
          <motion.div
            id="collage-left-vertical"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.1 }}
            className="absolute left-0 top-[200px] w-[230px] h-[400px] overflow-hidden rounded-[8px] bg-neutral-100 shadow-md group transition-all hover:shadow-xl duration-500"
          >
            <FallbackImage
              src={images.leftVertical}
              fallbackSrc={fallbacks.leftVertical}
              alt="NextSpace Tactile Materials"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
            />
          </motion.div>

          {/* Top Center Small Photo - Perfectly placed at left-[246px] to maintain 16px gap */}
          <motion.div
            id="collage-top-center"
            initial={{ opacity: 0, y: -40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="absolute left-[246px] top-[200px] w-[270px] h-[160px] overflow-hidden rounded-[8px] bg-neutral-100 shadow-md group transition-all hover:shadow-xl duration-500"
          >
            <FallbackImage
              src={images.topCenterSmall}
              fallbackSrc={fallbacks.topCenterSmall}
              alt="NextSpace Minimalist Elements"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
            />
          </motion.div>

          {/* Main Center Large Photo - The Focal Point - Reduced height, increased width, same 16px space */}
          <motion.div
            id="collage-main-center"
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1.2 }}
            className="absolute left-[532px] top-[60px] w-[440px] h-[280px] overflow-hidden rounded-[8px] bg-neutral-100 shadow-lg group transition-all hover:shadow-2xl duration-500 border border-white/40 z-10"
          >
            <FallbackImage
              src={images.mainCenterLarge}
              fallbackSrc={fallbacks.mainCenterLarge}
              alt="NextSpace Signature Lounge"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-[1.6s] ease-out group-hover:scale-[1.03]"
            />
          </motion.div>

          {/* Right Small Vertical Photo - Placed at left-[988px] to maintain 16px gap */}
          <motion.div
            id="collage-right-vertical"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.3 }}
            className="absolute left-[988px] top-[180px] w-[180px] h-[400px] overflow-hidden rounded-[8px] bg-neutral-100 shadow-md group transition-all hover:shadow-xl duration-500"
          >
            <FallbackImage
              src={images.rightVertical}
              fallbackSrc={fallbacks.rightVertical}
              alt="NextSpace Architectural Curves"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
            />
          </motion.div>

          {/* Bottom Center Photo - Aligned with top center block at left-[246px] */}
          <motion.div
            id="collage-bottom-center"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.4 }}
            className="absolute left-[246px] top-[380px] w-[270px] h-[220px] overflow-hidden rounded-[8px] bg-neutral-100 shadow-md group transition-all hover:shadow-xl duration-500"
          >
            <FallbackImage
              src={images.bottomCenter}
              fallbackSrc={fallbacks.bottomCenter}
              alt="NextSpace Lit Dining Workspace"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.04]"
            />
          </motion.div>

          {/* Bottom Right Photo - Aligned with main center lounge block at left-[532px] */}
          <motion.div
            id="collage-bottom-right"
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, delay: 0.5 }}
            className="absolute left-[532px] top-[360px] w-[440px] h-[240px] overflow-hidden rounded-[8px] bg-neutral-100 shadow-md group transition-all hover:shadow-xl duration-500"
          >
            <FallbackImage
              src={images.bottomRight}
              fallbackSrc={fallbacks.bottomRight}
              alt="NextSpace Studio Desk Detail"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover transition-transform duration-[1.4s] ease-out group-hover:scale-[1.05]"
            />
          </motion.div>

        </div>

        {/* Sophisticated Fluid Mobile Layout with Staggered Elements */}
        <div className="lg:hidden flex flex-col gap-8">

          <motion.div 
            id="nextspace-manifesto-mobile"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="space-y-2 border-l-2 border-neutral-900/10 pl-4"
          >
            <p className="font-dm-serif text-[20px] italic leading-[1.6] text-neutral-800 tracking-tight">
              "At NextSpace, we are passionate about creating exceptional
              interior and designs that elevate lifestyles and enrich
              experiences."
            </p>
          </motion.div>

          <div className="grid grid-cols-2 gap-3 pb-4">
            
            <motion.div
              id="mobile-img-1"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full h-[220px] overflow-hidden rounded-[8px] shadow-sm relative"
            >
              <FallbackImage
                src={images.leftVertical}
                fallbackSrc={fallbacks.leftVertical}
                alt=""
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              id="mobile-img-2"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full h-[160px] overflow-hidden rounded-[8px] shadow-sm self-end relative"
            >
              <FallbackImage
                src={images.topCenterSmall}
                fallbackSrc={fallbacks.topCenterSmall}
                alt=""
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              id="mobile-img-3"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full h-[260px] overflow-hidden rounded-[8px] shadow-sm col-span-2 relative"
            >
              <FallbackImage
                src={images.mainCenterLarge}
                fallbackSrc={fallbacks.mainCenterLarge}
                alt=""
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              id="mobile-img-4"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full h-[180px] overflow-hidden rounded-[8px] shadow-sm relative"
            >
              <FallbackImage
                src={images.rightVertical}
                fallbackSrc={fallbacks.rightVertical}
                alt=""
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              id="mobile-img-5"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full h-[220px] overflow-hidden rounded-[8px] shadow-sm relative"
            >
              <FallbackImage
                src={images.bottomCenter}
                fallbackSrc={fallbacks.bottomCenter}
                alt=""
                className="w-full h-full object-cover"
              />
            </motion.div>

            <motion.div
              id="mobile-img-6"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="w-full h-[160px] overflow-hidden rounded-[8px] shadow-sm col-span-2 relative"
            >
              <FallbackImage
                src={images.bottomRight}
                fallbackSrc={fallbacks.bottomRight}
                alt=""
                className="w-full h-full object-cover"
              />
            </motion.div>

          </div>

        </div>

        {/* Modern Elegant Bottom Quote under all images */}
        <motion.div 
          id="nextspace-footer-quote"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.2 }}
          className="mt-6 pt-6 border-t border-neutral-200/60 text-center max-w-3xl mx-auto space-y-4"
        >
          <span className="font-mono text-[9px] tracking-[0.4em] uppercase text-neutral-400 block font-bold">
            AESTHETIC MANIFESTO
          </span>
          <p className="font-dm-serif text-[20px] sm:text-[24px] italic text-neutral-800 leading-relaxed md:leading-relaxed max-w-2xl mx-auto">
            "Design is not just what it looks like and feels like. Design is how it works and elevates every silent moment."
          </p>
          <div className="flex justify-center items-center gap-2 text-[9px] font-mono tracking-widest uppercase text-neutral-400 font-bold">
            <span className="h-[1px] w-5 bg-neutral-300"></span>
            Saqib's Studio
            <span className="h-[1px] w-5 bg-neutral-300"></span>
          </div>
        </motion.div>

      </div>
    </section>
  );
}

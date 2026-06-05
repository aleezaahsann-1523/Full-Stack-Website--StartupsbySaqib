import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { testimonialsData } from "../data";

export default function TestimonialSlider() {
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(0); // -1 for left, 1 for right

  useEffect(() => {
    // Auto-slide trigger
    const interval = setInterval(() => {
      handleNext();
    }, 6000);

    return () => clearInterval(interval);
  }, [index]);

  const handleNext = () => {
    setDirection(1);
    setIndex((prevIndex) => (prevIndex + 1) % testimonialsData.length);
  };

  const handlePrev = () => {
    setDirection(-1);
    setIndex((prevIndex) => (prevIndex - 1 + testimonialsData.length) % testimonialsData.length);
  };

  const activeTestimonial = testimonialsData[index];

  return (
    <section id="testimonials" className="py-24 md:py-32 bg-black text-white font-sans overflow-hidden border-t border-neutral-900">
      <div className="max-w-4xl mx-auto px-6 text-center">
        
        {/* Header */}
        <div className="mb-12">
          <h2 className="font-serif text-4xl md:text-5xl font-bold tracking-wide mt-2 leading-relaxed italic">
            Client Consensus
          </h2>
        </div>

        {/* Outer frame container */}
        <div className="relative min-h-[380px] md:min-h-[340px] flex flex-col items-center justify-center">
          
          <ChevronLeft 
            onClick={handlePrev}
            id="btn-prev-testimonial"
            className="absolute left-0 top-1/2 -translate-y-1/2 w-8 h-8 text-white hover:text-black cursor-pointer transition-colors hidden md:block" 
          />
          <ChevronRight 
            onClick={handleNext}
            id="btn-next-testimonial"
            className="absolute right-0 top-1/2 -translate-y-1/2 w-8 h-8 text-neutral-500 hover:text-black cursor-pointer transition-colors hidden md:block" 
          />

          {/* Testimonial Panel */}
          <div className="w-full max-w-2xl px-6 md:px-12 relative">
            
            {/* Quote watermark icon */}
            <div className="flex justify-center mb-6 text-neutral-800">
              <Quote className="w-12 h-12 stroke-[1]" />
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={index}
                initial={{ opacity: 0, x: direction * 50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * 50 }}
                transition={{ duration: 0.4, ease: "easeOut" }}
                className="space-y-6"
              >
                {/* Client Review */}
                <p className="font-serif text-lg md:text-2xl text-white font-light leading-relaxed italic">
                  "{activeTestimonial.review}"
                </p>

                {/* Rating */}
                <div className="flex justify-center gap-1 text-amber-400">
                  {Array.from({ length: activeTestimonial.rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 stroke-none" />
                  ))}
                </div>

                {/* Client Face & Profile */}
                <div className="flex items-center justify-center gap-4 pt-4">
                  <img
                    src={activeTestimonial.imageUrl}
                    alt={activeTestimonial.name}
                    className="w-12 h-12 rounded-full object-cover border border-neutral-700"
                  />
                  <div className="text-left">
                    <h4 className="text-sm font-semibold text-white tracking-wide">
                      {activeTestimonial.name}
                    </h4>
                    <p className="text-xs text-neutral-500">
                      {activeTestimonial.role}, <span className="font-mono text-[10px] text-neutral-400">{activeTestimonial.company}</span>
                    </p>
                  </div>
                </div>

              </motion.div>
            </AnimatePresence>

          </div>

        </div>

        {/* Nav Dot Indicators */}
        <div className="flex justify-center gap-2 mt-8">
          {testimonialsData.map((_, i) => (
            <button
              id={`btn-dot-testimonial-${i}`}
              key={i}
              onClick={() => {
                setDirection(i > index ? 1 : -1);
                setIndex(i);
              }}
              className={`h-1.5 rounded-full transition-all cursor-pointer ${
                index === i ? "w-8 bg-white" : "w-2 bg-neutral-850 hover:bg-neutral-600"
              }`}
              aria-label={`Slide to feedback number ${i + 1}`}
            />
          ))}
        </div>

      </div>
    </section>
  );
}

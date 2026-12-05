import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Sparkles } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { CornerFlourishes, GoldDivider, KalashCrest } from "./MandalaOrnament";

/**
 * Interactive Royal Moments Showcase Carousel.
 * Supports optional photo URLs in weddingData.momentsGallery and renders
 * bespoke Rajasthani-arch royal artwork when no external photo is set.
 */
export default function MomentsGallery() {
  const slides = weddingData.momentsGallery;
  const [activeIndex, setActiveIndex] = useState(0);

  const handlePrev = () => {
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev + 1) % slides.length);
  };

  const current = slides[activeIndex];

  return (
    <section id="moments" className="px-4 md:px-6 py-6 md:py-10">
      <div className="text-center mb-5 md:mb-7">
        <p className="font-display text-[11px] md:text-xs uppercase tracking-[0.28em] text-royal-gold">
          Utsav Glimpses
        </p>
        <h2 className="font-display text-2xl md:text-3xl text-royal-ivory mt-1">
          Royal Celebration Moods
        </h2>
        <p className="text-xs md:text-sm text-royal-cream/70 mt-1">
          Explore the sights &amp; royal ambiance awaiting you in Jaipur
        </p>
        <GoldDivider className="my-3" />
      </div>

      <div className="max-w-3xl mx-auto royal-card relative rounded-3xl p-4 sm:p-6 overflow-hidden">
        <CornerFlourishes />

        <div className="relative overflow-hidden rounded-2xl border border-royal-gold/45">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, x: 24, scale: 0.98 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: -24, scale: 0.98 }}
              transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
              className={`transform-gpu relative min-h-[250px] md:min-h-[300px] flex flex-col items-center justify-center p-6 sm:p-10 text-center bg-gradient-to-br ${current.palette}`}
            >
              {current.imageUrl ? (
                <img
                  src={current.imageUrl}
                  alt={current.title}
                  className="absolute inset-0 w-full h-full object-cover opacity-55"
                />
              ) : (
                /* Ornate Rajasthani Jharokha Arch SVG Backdrop */
                <svg
                  aria-hidden="true"
                  viewBox="0 0 360 240"
                  className="pointer-events-none absolute inset-0 w-full h-full opacity-20 text-royal-gold"
                  fill="none"
                >
                  <path
                    d="M40 240V95C40 55 85 35 125 45C150 25 180 12 180 12C180 12 210 25 235 45C275 35 320 55 320 95V240"
                    stroke="currentColor"
                    strokeWidth="2"
                  />
                  <path
                    d="M65 240V105C65 72 100 58 135 64C155 48 180 38 180 38C180 38 205 48 225 64C260 58 295 72 295 105V240"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    strokeDasharray="4 4"
                  />
                </svg>
              )}

              <div className="relative z-10 max-w-md space-y-2.5">
                <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal-deep/80 border border-royal-gold/50 text-[10px] font-display uppercase tracking-[0.2em] text-royal-goldLight">
                  <Sparkles className="w-3 h-3 text-royal-gold" />
                  {current.tag}
                </span>

                <KalashCrest className="w-10 h-10 opacity-90" />

                <h3 className="font-display text-xl sm:text-2xl font-bold text-gold-gradient">
                  {current.title}
                </h3>

                <p className="font-serif italic text-sm sm:text-base text-royal-ivory/90 leading-relaxed">
                  {current.caption}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Carousel Controls */}
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous celebration slide"
            className="absolute left-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-royal-deep/80 border border-royal-gold/50 text-royal-goldLight flex items-center justify-center hover:bg-royal-maroon transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next celebration slide"
            className="absolute right-2.5 top-1/2 -translate-y-1/2 z-20 w-9 h-9 rounded-full bg-royal-deep/80 border border-royal-gold/50 text-royal-goldLight flex items-center justify-center hover:bg-royal-maroon transition-colors"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Slide Indicator Dots */}
        <div className="flex items-center justify-center gap-2 mt-4">
          {slides.map((slide, idx) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setActiveIndex(idx)}
              aria-label={`View ${slide.title}`}
              className={`h-2 rounded-full transition-all ${
                idx === activeIndex
                  ? "w-7 bg-royal-gold"
                  : "w-2 bg-royal-gold/35 hover:bg-royal-gold/60"
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

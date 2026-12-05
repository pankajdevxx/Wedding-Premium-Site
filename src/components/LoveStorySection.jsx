import React from "react";
import { motion } from "framer-motion";
import { Heart, MapPin } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { CornerFlourishes, GoldDivider } from "./MandalaOrnament";

/**
 * Responsive Couple Journey Timeline:
 * - Mobile: Clean vertical timeline with golden connecting thread.
 * - Desktop: Alternating left/right royal milestone cards.
 */
export default function LoveStorySection() {
  return (
    <section id="story" className="px-4 md:px-6 py-6 md:py-10">
      <div className="text-center mb-6 md:mb-8">
        <p className="font-display text-[11px] md:text-xs uppercase tracking-[0.28em] text-royal-gold">
          Hamari Kahani
        </p>
        <h2 className="font-display text-2xl md:text-3xl text-royal-ivory mt-1">
          A Journey Written in Gold
        </h2>
        <p className="text-xs md:text-sm text-royal-cream/70 mt-1">
          From our very first conversation to the sacred seven vows
        </p>
        <GoldDivider className="my-3" />
      </div>

      <div className="relative max-w-4xl mx-auto">
        {/* Vertical Golden Connecting Line */}
        <div
          aria-hidden="true"
          className="absolute left-4 md:left-1/2 top-2 bottom-2 w-[2px] md:-translate-x-1/2 bg-gradient-to-b from-royal-gold/20 via-royal-gold/75 to-royal-gold/20"
        />

        <div className="space-y-6 md:space-y-8">
          {weddingData.storyMilestones.map((item, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.06 }}
                className="transform-gpu relative flex items-start md:items-center"
              >
                {/* Timeline Jewel Dot */}
                <div className="absolute left-4 md:left-1/2 -translate-x-1/2 mt-5 md:mt-0 z-10 w-7 h-7 rounded-full bg-[#4A0404] border-2 border-royal-gold shadow-gold flex items-center justify-center">
                  <Heart className="w-3.5 h-3.5 text-royal-goldLight fill-royal-gold/40" />
                </div>

                {/* Milestone Card */}
                <div
                  className={`w-full pl-11 md:pl-0 md:w-[46%] ${
                    isEven ? "md:mr-auto md:pr-4" : "md:ml-auto md:pl-4"
                  }`}
                >
                  <div className="royal-card relative rounded-2xl p-4 sm:p-5 text-left">
                    <CornerFlourishes />

                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-royal-gold/15 border border-royal-gold/35 text-[10px] font-display uppercase tracking-wider text-royal-goldLight">
                        {item.date}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[11px] text-royal-cream/70">
                        <MapPin className="w-3 h-3 text-royal-gold" />
                        {item.location}
                      </span>
                    </div>

                    <h3 className="font-display text-base sm:text-lg font-bold text-royal-ivory">
                      {item.title}
                    </h3>
                    <p className="font-hindi text-xs text-royal-goldLight/85 mb-2">
                      {item.hindiSubtitle}
                    </p>
                    <p className="font-serif text-sm text-royal-cream/85 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

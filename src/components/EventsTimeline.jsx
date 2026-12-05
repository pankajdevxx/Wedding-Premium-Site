import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Calendar,
  Clock,
  Crown,
  MapPin,
  Music,
  RotateCw,
  Shirt,
  Sparkles,
  Utensils,
} from "lucide-react";
import { weddingData } from "../data/weddingData";
import { CornerFlourishes, GoldDivider } from "./MandalaOrnament";

const ICON_MAP = {
  sparkles: Sparkles,
  music: Music,
  crown: Crown,
  utensils: Utensils,
};

function CeremonyFlipCard({ event, index }) {
  const [isFlipped, setIsFlipped] = useState(false);
  const Icon = ICON_MAP[event.icon] || Sparkles;

  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.55, delay: index * 0.08 }}
      whileHover={{ y: -3, rotateX: 2, rotateY: -2 }}
      whileTap={{ scale: 0.985 }}
      onClick={() => setIsFlipped((prev) => !prev)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          setIsFlipped((prev) => !prev);
        }
      }}
      aria-label={`${event.title} — tap to flip for dress code and details`}
      className="transform-gpu perspective-1000 cursor-pointer focus:outline-none"
    >
      <motion.div
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
        className="transform-gpu preserve-3d grid grid-cols-1 w-full"
      >
        {/* Front Face */}
        <div className="backface-hidden col-start-1 row-start-1 royal-card relative rounded-2xl p-5 flex flex-col justify-between min-h-[225px]">
          <CornerFlourishes />

          <div className="flex items-start justify-between gap-3">
            <div className="flex items-center gap-3">
              <div
                className="w-11 h-11 rounded-xl border border-royal-gold/55 flex items-center justify-center shrink-0 shadow-gold"
                style={{
                  background: `linear-gradient(135deg, ${event.accentColor}44, rgba(43,2,2,0.9))`,
                }}
              >
                <Icon className="w-5 h-5 text-royal-goldLight" />
              </div>
              <div>
                <h3 className="font-display text-lg font-bold text-royal-ivory leading-snug">
                  {event.title}
                </h3>
                <p className="font-hindi text-xs text-royal-goldLight/85">
                  {event.hindiTitle}
                </p>
              </div>
            </div>

            <span className="shrink-0 text-[10px] font-display uppercase tracking-wider px-2 py-1 rounded-full border border-royal-gold/35 bg-royal-deep/80 text-royal-goldLight">
              0{index + 1}
            </span>
          </div>

          <div className="my-4 space-y-2 text-xs text-royal-cream/90">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5 text-royal-gold shrink-0" />
              <span className="font-medium">{event.date}</span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-royal-gold shrink-0" />
              <span>{event.time}</span>
            </div>
            <div className="flex items-start gap-2">
              <MapPin className="w-3.5 h-3.5 text-royal-gold shrink-0 mt-0.5" />
              <span className="text-royal-cream/80">{event.venue}</span>
            </div>
          </div>

          <div className="pt-2 border-t border-royal-gold/20 flex items-center justify-between text-[11px] text-royal-goldLight/90">
            <span>Tap card for Dress Code &amp; Details</span>
            <RotateCw className="w-3.5 h-3.5 text-royal-gold" />
          </div>
        </div>

        {/* Back Face */}
        <div
          style={{ transform: "rotateY(180deg)" }}
          className="backface-hidden col-start-1 row-start-1 royal-card relative rounded-2xl p-5 flex flex-col justify-between min-h-[225px] bg-gradient-to-br from-[#5B0808] to-[#2B0202]"
        >
          <CornerFlourishes />

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="font-display text-xs uppercase tracking-[0.2em] text-royal-gold">
                {event.title}
              </span>
              <RotateCw className="w-3.5 h-3.5 text-royal-gold/80" />
            </div>

            <p className="font-serif italic text-sm text-royal-ivory/90 leading-relaxed">
              {event.description}
            </p>

            {/* Dress Code */}
            <div className="rounded-xl bg-royal-deep/80 border border-royal-gold/40 px-3 py-2 flex items-start gap-2">
              <Shirt className="w-4 h-4 text-royal-gold shrink-0 mt-0.5" />
              <div className="text-left">
                <p className="text-[10px] uppercase tracking-wider text-royal-goldLight/75">
                  Dress Code
                </p>
                <p className="text-xs font-medium text-royal-ivory">
                  {event.dressCode}
                </p>
              </div>
            </div>

            {/* Highlights */}
            <div className="flex flex-wrap gap-1.5 pt-0.5">
              {event.highlights.map((item) => (
                <span
                  key={item}
                  className="text-[10px] px-2.5 py-1 rounded-full bg-royal-gold/15 border border-royal-gold/30 text-royal-goldLight"
                >
                  ✦ {item}
                </span>
              ))}
            </div>
          </div>

          <div className="pt-3 text-[11px] text-center text-royal-goldLight/80">
            Tap anywhere to flip back
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

/**
 * 3D Tilt & Flip Ceremony Timeline Section.
 * Single column on Mobile, 2x2 Royal Grid on Desktop.
 */
export default function EventsTimeline() {
  return (
    <section id="events" className="px-4 md:px-6 py-6 md:py-10">
      <div className="text-center mb-5 md:mb-7">
        <p className="font-display text-[11px] md:text-xs uppercase tracking-[0.28em] text-royal-gold">
          Shubh Karyakram
        </p>
        <h2 className="font-display text-2xl md:text-3xl text-royal-ivory mt-1">
          Wedding Ceremonies
        </h2>
        <p className="text-xs md:text-sm text-royal-cream/70 mt-1">
          Tap or click any royal ceremony card to flip in 3D for dress code &amp; highlights
        </p>
        <GoldDivider className="my-3" />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {weddingData.events.map((event, idx) => (
          <CeremonyFlipCard key={event.id} event={event} index={idx} />
        ))}
      </div>
    </section>
  );
}

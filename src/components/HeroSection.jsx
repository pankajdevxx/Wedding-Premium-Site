import React, { Suspense, lazy } from "react";
import { motion } from "framer-motion";
import { ChevronDown, Flower2, HeartHandshake, Sparkles } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { CornerFlourishes, GoldDivider, KalashCrest } from "./MandalaOrnament";

const Couple3DCrest = lazy(() => import("./Couple3DCrest"));

/**
 * Royal Hero Section displaying sacred blessing, personalized guest badge,
 * interactive 3D rings crest, couple names, and Pushpavarsha blessing trigger.
 */
export default function HeroSection({
  guestName,
  blessingCount,
  onShowerBlessings,
}) {
  const { couple, invocation, sanskritBlessing, cardTitle } = weddingData;

  return (
    <section
      id="hero"
      className="relative pt-7 md:pt-10 pb-8 md:pb-12 px-4 md:px-6"
    >
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
        className="transform-gpu royal-card relative rounded-3xl px-5 py-8 md:px-10 md:py-12 text-center overflow-hidden"
      >
        <CornerFlourishes />

        {/* Top radial crown glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-64 md:w-96 h-44 rounded-full bg-royal-gold/15 blur-2xl"
        />

        {/* Personalized Guest Banner */}
        {guestName && (
          <div className="mb-4 inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full bg-royal-gold/15 border border-royal-gold/45 text-[11px] font-medium text-royal-goldLight">
            <Sparkles className="w-3 h-3 text-royal-gold" />
            <span>Cordially Invited: {guestName}</span>
          </div>
        )}

        {/* Sacred Invocation */}
        <p className="font-hindi text-base sm:text-lg md:text-xl text-royal-goldLight tracking-wide">
          {invocation}
        </p>

        <KalashCrest className="mt-3 mb-2 w-12 h-12 md:w-14 md:h-14" />

        <p className="font-hindi text-[11px] md:text-xs leading-relaxed text-royal-cream/70 max-w-xs md:max-w-md mx-auto">
          {sanskritBlessing}
        </p>

        <GoldDivider />

        {/* Shubh Vivah Heading */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.15, duration: 0.7 }}
          className="transform-gpu space-y-1.5"
        >
          <span className="inline-block font-display text-[11px] md:text-xs uppercase tracking-[0.34em] text-royal-goldLight/90">
            {cardTitle}
          </span>
          <p className="font-serif italic text-sm md:text-base text-royal-cream/85 px-2 max-w-xl mx-auto leading-relaxed">
            {couple.invitationVerse}
          </p>
        </motion.div>

        {/* Interactive 3D Wedding Rings Crest */}
        <div className="mt-4">
          <Suspense fallback={<div className="h-36 md:h-40" />}>
            <Couple3DCrest />
          </Suspense>
        </div>

        {/* Groom & Bride Royal Typography (Stacked on Mobile, Side-by-Side on Desktop) */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.8 }}
          className="transform-gpu my-5 md:my-7 grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] items-center gap-4 md:gap-8"
        >
          {/* Groom */}
          <div className="space-y-0.5">
            <h1 className="font-script text-5xl sm:text-6xl md:text-7xl text-gold-gradient animate-shimmer leading-tight pb-1">
              {couple.groom.firstName}
            </h1>
            <p className="font-display text-xs md:text-sm uppercase tracking-[0.18em] text-royal-ivory font-semibold">
              {couple.groom.fullName}
            </p>
            <p className="font-hindi text-xs text-royal-goldLight/80 mt-0.5">
              {couple.groom.hindiName}
            </p>
            <p className="text-[11px] md:text-xs text-royal-cream/70 mt-1 max-w-[270px] mx-auto leading-snug">
              {couple.groom.parentsNote}
            </p>
          </div>

          {/* Ampersand Crest */}
          <div className="flex items-center justify-center gap-3 py-1 md:flex-col md:py-0">
            <span className="h-[1px] w-10 md:w-[1px] md:h-10 bg-royal-gold/40" />
            <span className="inline-flex items-center justify-center w-9 h-9 md:w-12 md:h-12 rounded-full border border-royal-gold/60 bg-royal-maroon text-royal-gold shadow-gold">
              <HeartHandshake className="w-4 h-4 md:w-5 md:h-5" />
            </span>
            <span className="h-[1px] w-10 md:w-[1px] md:h-10 bg-royal-gold/40" />
          </div>

          {/* Bride */}
          <div className="space-y-0.5">
            <h2 className="font-script text-5xl sm:text-6xl md:text-7xl text-gold-gradient animate-shimmer leading-tight pb-1">
              {couple.bride.firstName}
            </h2>
            <p className="font-display text-xs md:text-sm uppercase tracking-[0.18em] text-royal-ivory font-semibold">
              {couple.bride.fullName}
            </p>
            <p className="font-hindi text-xs text-royal-goldLight/80 mt-0.5">
              {couple.bride.hindiName}
            </p>
            <p className="text-[11px] md:text-xs text-royal-cream/70 mt-1 max-w-[270px] mx-auto leading-snug">
              {couple.bride.parentsNote}
            </p>
          </div>
        </motion.div>

        {/* Hashtag & Pushpavarsha Blessing Action */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 pt-1">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-royal-gold/45 bg-royal-deep/80 text-xs font-display tracking-widest text-royal-goldLight">
            <span>{couple.hashtag}</span>
          </div>

          <motion.button
            type="button"
            whileTap={{ scale: 0.94 }}
            onClick={onShowerBlessings}
            className="transform-gpu inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-[#D4AF37] via-[#F5E29C] to-[#D4AF37] text-[#3A0303] font-semibold text-xs shadow-gold hover:brightness-105 transition-all"
          >
            <Flower2 className="w-4 h-4" />
            <span>Shower Blessings (पुष्पवर्षा)</span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#4A0404] text-[#F5E29C] text-[10px] font-bold tabular-nums">
              {blessingCount}
            </span>
          </motion.button>
        </div>

        {/* Scroll Cue */}
        <motion.a
          href="#scratch-date"
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="mt-6 flex flex-col items-center gap-1 text-[11px] uppercase tracking-[0.2em] text-royal-gold/85 hover:text-royal-goldLight transition-colors"
        >
          <span>Reveal The Sacred Date</span>
          <ChevronDown className="w-4 h-4" />
        </motion.a>
      </motion.div>
    </section>
  );
}

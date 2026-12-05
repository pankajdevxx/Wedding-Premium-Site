import React, { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { KalashCrest } from "./MandalaOrnament";

/**
 * Full-screen Royal Maroon (#4A0404) & Gold (#D4AF37) 3D Envelope Opening Screen.
 * Tapping the wax seal opens the 3D flap, slides out the inner card, and begins
 * optional ambient wedding music cleanly inside the user interaction event.
 */
export default function EnvelopeIntro({ onOpen, onAudioStart, guestName }) {
  const [isOpening, setIsOpening] = useState(false);

  const handleOpenEnvelope = () => {
    if (isOpening) return;
    setIsOpening(true);
    // Unlock Web Audio synchronously inside user tap gesture
    if (onAudioStart) onAudioStart();
    // Let the 3D flap open & inner card rise before transitioning to hero
    window.setTimeout(() => {
      onOpen();
    }, 1150);
  };

  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{
        opacity: 0,
        scale: 1.06,
        transition: { duration: 0.75, ease: [0.22, 1, 0.36, 1] },
      }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center px-4 py-6 bg-[#2B0202]/70 backdrop-blur-[2px] overflow-hidden"
    >
      {/* Subtle ambient golden radial aura */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_40%,rgba(212,175,55,0.22),transparent_65%)]"
      />

      <div className="relative z-10 w-full max-w-sm md:max-w-md mx-auto flex flex-col items-center text-center">
        {/* Sacred Ganesha Invocation */}
        <motion.p
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-hindi text-lg sm:text-xl md:text-2xl tracking-wide text-royal-goldLight mb-2"
        >
          {weddingData.invocation}
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.85 }}
          transition={{ delay: 0.2, duration: 0.7 }}
          className="font-display text-[11px] md:text-xs uppercase tracking-[0.28em] text-royal-gold/90 mb-4"
        >
          {weddingData.cardSubtitle}
        </motion.p>

        {guestName && (
          <motion.div
            initial={{ opacity: 0, scale: 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.25, duration: 0.5 }}
            className="mb-5 px-4 py-1 rounded-full bg-royal-gold/15 border border-royal-gold/50 text-xs text-royal-goldLight font-medium"
          >
            Specially For: {guestName}
          </motion.div>
        )}

        {/* 3D Royal Envelope Container */}
        <div className="relative w-full max-w-[330px] md:max-w-[390px] aspect-[4/3] perspective-1000">
          {/* Envelope Back Plate */}
          <div className="absolute inset-0 rounded-2xl bg-[#3A0303] border border-royal-gold/55 shadow-royal" />

          {/* Inner Royal Invitation Card peeking out */}
          <motion.div
            initial={{ y: 0, scale: 0.94 }}
            animate={
              isOpening
                ? { y: -96, scale: 1 }
                : { y: 0, scale: 0.94 }
            }
            transition={{
              delay: isOpening ? 0.35 : 0,
              duration: 0.85,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="transform-gpu absolute inset-x-3 top-3 bottom-3 rounded-xl bg-gradient-to-b from-[#FFF8E7] to-[#F5E7C3] border-2 border-royal-gold shadow-xl flex flex-col items-center justify-center px-4 py-3 text-[#4A0404]"
          >
            <KalashCrest className="w-10 h-10 !text-[#8B5A00] mb-1" />
            <p className="font-display text-[10px] uppercase tracking-[0.25em] text-[#8B5A00]">
              {weddingData.cardTitle}
            </p>
            <h2 className="font-script text-3xl text-[#4A0404] mt-1 leading-none">
              {weddingData.couple.groom.firstName} &amp;{" "}
              {weddingData.couple.bride.firstName}
            </h2>
            <p className="font-serif italic text-xs text-[#6B1D1D] mt-1">
              {weddingData.weddingDate.displayDate}
            </p>
          </motion.div>

          {/* Envelope Front Left & Right Folds (SVG geometric pocket) */}
          <div className="pointer-events-none absolute inset-0 rounded-2xl overflow-hidden z-10">
            <svg
              viewBox="0 0 330 248"
              preserveAspectRatio="none"
              className="w-full h-full"
            >
              <defs>
                <linearGradient id="maroonFoldL" x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0%" stopColor="#5C0707" />
                  <stop offset="100%" stopColor="#3B0303" />
                </linearGradient>
                <linearGradient id="maroonFoldB" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#4A0404" />
                  <stop offset="100%" stopColor="#2F0202" />
                </linearGradient>
              </defs>
              {/* Left & Right Triangles */}
              <polygon points="0,0 165,134 0,248" fill="url(#maroonFoldL)" />
              <polygon points="330,0 165,134 330,248" fill="url(#maroonFoldL)" />
              {/* Bottom Triangle */}
              <polygon points="0,248 165,118 330,248" fill="url(#maroonFoldB)" />
              {/* Gold Trim Lines */}
              <polyline
                points="0,248 165,118 330,248"
                fill="none"
                stroke="#D4AF37"
                strokeOpacity="0.65"
                strokeWidth="1.6"
              />
              <line
                x1="0"
                y1="0"
                x2="165"
                y2="134"
                stroke="#D4AF37"
                strokeOpacity="0.4"
                strokeWidth="1.2"
              />
              <line
                x1="330"
                y1="0"
                x2="165"
                y2="134"
                stroke="#D4AF37"
                strokeOpacity="0.4"
                strokeWidth="1.2"
              />
            </svg>
          </div>

          {/* 3D Top Flap */}
          <motion.div
            style={{ transformOrigin: "top center" }}
            initial={{ rotateX: 0 }}
            animate={isOpening ? { rotateX: -175 } : { rotateX: 0 }}
            transition={{ duration: 0.75, ease: [0.4, 0, 0.2, 1] }}
            className={`transform-gpu preserve-3d absolute inset-x-0 top-0 h-[58%] ${
              isOpening ? "z-0" : "z-20"
            }`}
          >
            <svg
              viewBox="0 0 330 144"
              preserveAspectRatio="none"
              className="w-full h-full drop-shadow-[0_8px_12px_rgba(0,0,0,0.45)]"
            >
              <defs>
                <linearGradient id="topFlapGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor="#650808" />
                  <stop offset="100%" stopColor="#4A0404" />
                </linearGradient>
              </defs>
              <polygon
                points="0,0 330,0 165,142"
                fill="url(#topFlapGrad)"
                stroke="#D4AF37"
                strokeOpacity="0.85"
                strokeWidth="2"
              />
            </svg>
          </motion.div>

          {/* Golden Wax Seal Button ("Tap to Open Invitation") */}
          <motion.button
            type="button"
            onClick={handleOpenEnvelope}
            disabled={isOpening}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            animate={
              isOpening
                ? { scale: 0.5, opacity: 0 }
                : {
                    boxShadow: [
                      "0 0 0 0 rgba(212, 175, 55, 0.45)",
                      "0 0 0 14px rgba(212, 175, 55, 0)",
                    ],
                  }
            }
            transition={
              isOpening
                ? { duration: 0.3 }
                : { repeat: Infinity, duration: 2, ease: "easeOut" }
            }
            aria-label="Tap to Open Invitation"
            className="transform-gpu absolute left-1/2 top-[53%] -translate-x-1/2 -translate-y-1/2 z-30 w-24 h-24 rounded-full bg-gradient-to-br from-[#F5E29C] via-[#D4AF37] to-[#8C640F] border-2 border-[#FFF8E7]/80 shadow-[0_8px_25px_rgba(0,0,0,0.65)] flex flex-col items-center justify-center text-[#3A0303] cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-royal-goldLight"
          >
            {/* Inner embossed ring */}
            <span className="absolute inset-1.5 rounded-full border border-[#4A0404]/40 pointer-events-none" />
            <Sparkles className="w-4 h-4 mb-0.5 text-[#4A0404]" />
            <span className="font-display font-bold text-[10px] tracking-wider uppercase leading-tight px-2">
              Tap to Open
            </span>
            <span className="font-serif italic text-[9px] text-[#4A0404]/90">
              Invitation
            </span>
          </motion.button>
        </div>

        {/* Bottom instruction caption */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.7 }}
          className="mt-8 space-y-1.5"
        >
          <p className="font-serif text-base text-royal-ivory/90">
            Cordially Inviting You to Celebrate
          </p>
          <p className="font-display text-sm tracking-[0.2em] text-gold-gradient font-semibold">
            {weddingData.couple.groom.firstName.toUpperCase()} &amp;{" "}
            {weddingData.couple.bride.firstName.toUpperCase()}
          </p>
          <p className="text-xs text-royal-goldLight/65 pt-1">
            Tap the royal golden seal to open &amp; play wedding music
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

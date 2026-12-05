import React, { Suspense, lazy, useCallback, useEffect, useState } from "react";
import { AnimatePresence, motion, useScroll, useSpring } from "framer-motion";
import confetti from "canvas-confetti";
import {
  Calendar,
  Flower2,
  Heart,
  MapPin,
  Music2,
  Sparkles,
  Users,
  Volume2,
  VolumeX,
} from "lucide-react";
import EnvelopeIntro from "./components/EnvelopeIntro";
import EventsTimeline from "./components/EventsTimeline";
import FamilyDetails from "./components/FamilyDetails";
import GuestConcierge from "./components/GuestConcierge";
import HeroSection from "./components/HeroSection";
import LoveStorySection from "./components/LoveStorySection";
import MomentsGallery from "./components/MomentsGallery";
import ScratchDateCard from "./components/ScratchDateCard";
import VenueAndRsvp from "./components/VenueAndRsvp";
import { weddingData } from "./data/weddingData";
import { AUDIO_MOODS, weddingAudio } from "./utils/weddingAudio";

const Petals3D = lazy(() => import("./components/Petals3D"));

const NAV_LINKS = [
  { href: "#hero", label: "Shubh Vivah" },
  { href: "#scratch-date", label: "Date" },
  { href: "#story", label: "Story" },
  { href: "#events", label: "Ceremonies" },
  { href: "#family", label: "Families" },
  { href: "#concierge", label: "Guide" },
  { href: "#venue-rsvp", label: "RSVP" },
];

function getInitialGuestName() {
  if (typeof window === "undefined") return "";
  const param = new URLSearchParams(window.location.search).get("guest");
  return param ? param.trim() : "";
}

function getInitialBlessings() {
  try {
    const saved = Number(localStorage.getItem("wedding_blessing_count"));
    if (!Number.isNaN(saved) && saved >= 108) return saved;
  } catch {
    // ignore storage errors
  }
  return 108;
}

export default function App() {
  const [isEnvelopeOpen, setIsEnvelopeOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(false);
  const [audioMood, setAudioMood] = useState("santoor");
  const [guestName, setGuestName] = useState(getInitialGuestName);
  const [blessingCount, setBlessingCount] = useState(getInitialBlessings);
  const [boostUntil, setBoostUntil] = useState(0);

  const { scrollYProgress } = useScroll();
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 26,
    restDelta: 0.001,
  });

  useEffect(() => {
    return () => {
      weddingAudio.stop();
    };
  }, []);

  const handleAudioStart = () => {
    const started = weddingAudio.start();
    if (!started) {
      setIsMuted(true);
    } else {
      setIsMuted(false);
    }
  };

  const handleToggleMute = () => {
    const nextMuted = weddingAudio.toggleMute();
    setIsMuted(nextMuted);
  };

  const handleCycleMood = () => {
    const nextMood = audioMood === "santoor" ? "shehnai" : "santoor";
    setAudioMood(nextMood);
    weddingAudio.setMood(nextMood);
    if (isMuted) {
      weddingAudio.setMuted(false);
      setIsMuted(false);
    }
  };

  const handleShowerBlessings = useCallback(() => {
    setBoostUntil(Date.now() + 2600);
    setBlessingCount((prev) => {
      const next = prev + 1;
      try {
        localStorage.setItem("wedding_blessing_count", String(next));
      } catch {
        // ignore storage errors
      }
      return next;
    });

    try {
      confetti({
        particleCount: 45,
        spread: 75,
        origin: { y: 0.72 },
        colors: ["#D4AF37", "#F5E29C", "#FFF8E7", "#C93B52", "#991B1B"],
      });
    } catch {
      // ignore confetti errors
    }
  }, []);

  return (
    <div className="relative min-h-screen w-full overflow-x-hidden bg-palace-pattern text-royal-ivory">
      {/* Golden Scroll Progress Thread */}
      {isEnvelopeOpen && (
        <motion.div
          style={{ scaleX: smoothProgress, transformOrigin: "0% 50%" }}
          className="fixed top-0 left-0 right-0 h-[3px] z-50 bg-gradient-to-r from-[#9E7415] via-[#F5E29C] to-[#D4AF37]"
        />
      )}

      {/* Always-on 60fps 3D Floating Rose & Gold Petals + Ambient Mandala Background */}
      <Suspense fallback={null}>
        <Petals3D boostUntil={boostUntil} />
      </Suspense>

      {/* 3D Royal Envelope Opening Screen */}
      <AnimatePresence>
        {!isEnvelopeOpen && (
          <EnvelopeIntro
            guestName={guestName}
            onAudioStart={handleAudioStart}
            onOpen={() => setIsEnvelopeOpen(true)}
          />
        )}
      </AnimatePresence>

      {/* Main Responsive Desktop & Mobile 3D Animated Wedding Invitation */}
      {isEnvelopeOpen && (
        <>
          {/* Desktop Top Quick Navigation Bar */}
          <motion.header
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="transform-gpu hidden md:block sticky top-3 z-40 px-6"
          >
            <nav
              aria-label="Invitation sections"
              className="max-w-5xl mx-auto rounded-full border border-royal-gold/45 bg-[#2B0202]/85 backdrop-blur-md px-5 py-2.5 shadow-royal flex items-center justify-between gap-3"
            >
              <a
                href="#hero"
                className="font-script text-2xl text-gold-gradient leading-none shrink-0 pr-1"
              >
                {weddingData.couple.groom.firstName} &amp;{" "}
                {weddingData.couple.bride.firstName}
              </a>

              <div className="flex items-center gap-4 text-[11px] font-display tracking-wider uppercase text-royal-cream/85">
                {NAV_LINKS.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    className="hover:text-royal-goldLight transition-colors"
                  >
                    {link.label}
                  </a>
                ))}
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={handleCycleMood}
                  title="Switch classical instrument mood"
                  className="inline-flex items-center gap-1 rounded-full border border-royal-gold/40 bg-royal-deep/90 px-2.5 py-1.5 text-[11px] text-royal-goldLight hover:border-royal-gold transition-colors"
                >
                  <Music2 className="w-3.5 h-3.5 text-royal-gold" />
                  <span className="hidden lg:inline">
                    {AUDIO_MOODS[audioMood]?.label}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleToggleMute}
                  aria-label={isMuted ? "Unmute wedding music" : "Mute wedding music"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-royal-gold/55 bg-[#4A0404]/90 px-3 py-1.5 text-xs font-medium text-royal-goldLight hover:brightness-110 transition-all"
                >
                  {isMuted ? (
                    <>
                      <VolumeX className="w-3.5 h-3.5 text-royal-gold" />
                      <span>Muted</span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-3.5 h-3.5 text-royal-goldLight animate-pulse" />
                      <span>On</span>
                    </>
                  )}
                </button>
              </div>
            </nav>
          </motion.header>

          {/* Mobile Floating Audio Controls (Mood + Mute/Unmute) */}
          <div className="md:hidden fixed top-3.5 right-3.5 z-40 flex items-center gap-2">
            <button
              type="button"
              onClick={handleCycleMood}
              aria-label="Switch music mood"
              className="rounded-full border border-royal-gold/55 bg-[#3A0303]/90 backdrop-blur-md px-2.5 py-2 text-[10px] font-medium text-royal-goldLight shadow-gold active:scale-95 transition-all inline-flex items-center gap-1"
            >
              <Music2 className="w-3.5 h-3.5 text-royal-gold" />
              <span>{audioMood === "santoor" ? "Santoor" : "Shehnai"}</span>
            </button>

            <motion.button
              type="button"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.35 }}
              onClick={handleToggleMute}
              aria-label={isMuted ? "Unmute wedding music" : "Mute wedding music"}
              className="transform-gpu rounded-full border border-royal-gold/65 bg-[#3A0303]/90 backdrop-blur-md p-2 text-royal-goldLight shadow-gold active:scale-95 transition-all"
            >
              {isMuted ? (
                <VolumeX className="w-4 h-4 text-royal-gold" />
              ) : (
                <Volume2 className="w-4 h-4 text-royal-goldLight animate-pulse" />
              )}
            </motion.button>
          </div>

          {/* Mobile Floating Bottom Quick Dock */}
          <nav
            aria-label="Mobile quick navigation"
            className="md:hidden fixed bottom-3 inset-x-3 z-40 rounded-2xl border border-royal-gold/50 bg-[#2B0202]/92 backdrop-blur-md px-2 py-1.5 shadow-royal flex items-center justify-around text-[10px] text-royal-cream/85"
          >
            <a
              href="#scratch-date"
              className="flex flex-col items-center gap-0.5 py-1 px-2 hover:text-royal-goldLight"
            >
              <Calendar className="w-4 h-4 text-royal-gold" />
              <span>Date</span>
            </a>
            <a
              href="#story"
              className="flex flex-col items-center gap-0.5 py-1 px-2 hover:text-royal-goldLight"
            >
              <Heart className="w-4 h-4 text-royal-gold" />
              <span>Story</span>
            </a>
            <a
              href="#events"
              className="flex flex-col items-center gap-0.5 py-1 px-2 hover:text-royal-goldLight"
            >
              <Sparkles className="w-4 h-4 text-royal-gold" />
              <span>Events</span>
            </a>
            <a
              href="#family"
              className="flex flex-col items-center gap-0.5 py-1 px-2 hover:text-royal-goldLight"
            >
              <Users className="w-4 h-4 text-royal-gold" />
              <span>Family</span>
            </a>
            <button
              type="button"
              onClick={handleShowerBlessings}
              className="flex flex-col items-center gap-0.5 py-1 px-2 text-royal-goldLight font-semibold active:scale-95 transition-transform"
            >
              <Flower2 className="w-4 h-4 text-royal-goldLight" />
              <span>Bless</span>
            </button>
            <a
              href="#venue-rsvp"
              className="flex flex-col items-center gap-0.5 py-1 px-2 hover:text-royal-goldLight"
            >
              <MapPin className="w-4 h-4 text-royal-gold" />
              <span>RSVP</span>
            </a>
          </nav>

          {/* Responsive Container: Mobile-first max-w-md, expanding cleanly on Tablet/Desktop */}
          <main className="relative z-10 w-full max-w-md md:max-w-4xl lg:max-w-5xl mx-auto overflow-x-hidden">
            <HeroSection
              guestName={guestName}
              blessingCount={blessingCount}
              onShowerBlessings={handleShowerBlessings}
            />
            <ScratchDateCard />
            <LoveStorySection />
            <EventsTimeline />
            <MomentsGallery />
            <FamilyDetails />
            <GuestConcierge onApplyGuestName={setGuestName} />
            <VenueAndRsvp />
          </main>
        </>
      )}
    </div>
  );
}

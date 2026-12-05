import React, { useCallback, useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import { Calendar, CalendarPlus, Clock, Download, Sparkles } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { CornerFlourishes, GoldDivider } from "./MandalaOrnament";

function calculateTimeLeft(targetISO) {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isPast: true };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
    isPast: false,
  };
}

function buildGoogleCalendarUrl() {
  const { calendarEvent } = weddingData.weddingDate;
  const params = new URLSearchParams({
    action: "TEMPLATE",
    text: calendarEvent.title,
    dates: `${calendarEvent.startISO}/${calendarEvent.endISO}`,
    details: calendarEvent.description,
    location: weddingData.venue.fullAddress,
  });
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

function downloadIcsFile() {
  const { calendarEvent } = weddingData.weddingDate;
  const icsContent = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//Royal 3D Wedding Invite//EN",
    "BEGIN:VEVENT",
    `DTSTART:${calendarEvent.startISO}`,
    `DTEND:${calendarEvent.endISO}`,
    `SUMMARY:${calendarEvent.title}`,
    `DESCRIPTION:${calendarEvent.description}`,
    `LOCATION:${weddingData.venue.fullAddress}`,
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([icsContent], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = "Aarav-Ananya-Shubh-Vivah.ics";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

/**
 * Interactive Touch & Mouse Scratch Card revealing the Wedding Date & Muhurat.
 * Automatically clears once >= 45% of golden foil is scratched and triggers
 * gold/maroon confetti + live Countdown Timer + Save to Calendar actions.
 */
export default function ScratchDateCard() {
  const canvasRef = useRef(null);
  const containerRef = useRef(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef(null);
  const strokeTickRef = useRef(0);

  const [isRevealed, setIsRevealed] = useState(false);
  const [scratchPercent, setScratchPercent] = useState(0);
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(weddingData.weddingDate.countdownTargetISO)
  );

  // Live countdown interval once revealed
  useEffect(() => {
    if (!isRevealed) return undefined;
    setTimeLeft(calculateTimeLeft(weddingData.weddingDate.countdownTargetISO));
    const timer = window.setInterval(() => {
      setTimeLeft(calculateTimeLeft(weddingData.weddingDate.countdownTargetISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [isRevealed]);

  // Draw metallic golden foil texture onto the canvas
  const drawGoldFoil = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container || isRevealed) return;

    const rect = container.getBoundingClientRect();
    if (rect.width === 0 || rect.height === 0) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.round(rect.width * dpr);
    canvas.height = Math.round(rect.height * dpr);

    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    const w = rect.width;
    const h = rect.height;

    // Brushed gold metallic base gradient
    const grad = ctx.createLinearGradient(0, 0, w, h);
    grad.addColorStop(0, "#9E7415");
    grad.addColorStop(0.28, "#E5C158");
    grad.addColorStop(0.5, "#FFF0B3");
    grad.addColorStop(0.75, "#D4AF37");
    grad.addColorStop(1, "#8B620C");

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, w, h);

    // Subtle shimmer foil striations
    ctx.strokeStyle = "rgba(255, 255, 255, 0.14)";
    ctx.lineWidth = 1;
    for (let x = -h; x < w + h; x += 14) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x + h * 0.6, h);
      ctx.stroke();
    }

    // Inner ornamental frame
    ctx.strokeStyle = "rgba(74, 4, 4, 0.45)";
    ctx.lineWidth = 1.5;
    ctx.strokeRect(10, 10, w - 20, h - 20);

    // Sparkle accents on foil
    ctx.fillStyle = "rgba(255, 248, 231, 0.55)";
    const dots = [
      [w * 0.16, h * 0.25],
      [w * 0.84, h * 0.24],
      [w * 0.18, h * 0.76],
      [w * 0.82, h * 0.77],
    ];
    dots.forEach(([dx, dy]) => {
      ctx.beginPath();
      ctx.arc(dx, dy, 2.2, 0, Math.PI * 2);
      ctx.fill();
    });

    // Prompt typography on the foil
    ctx.fillStyle = "#3A0303";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";

    ctx.font = '600 12px "Cinzel", Georgia, serif';
    ctx.fillText("✦  SHUBH MUHURAT  ✦", w / 2, h / 2 - 24);

    ctx.font = '700 16px "Plus Jakarta Sans", sans-serif';
    ctx.fillText("Scratch Here to Reveal", w / 2, h / 2 + 2);
    ctx.fillText("Wedding Date", w / 2, h / 2 + 24);
  }, [isRevealed]);

  useEffect(() => {
    drawGoldFoil();
    const handleResize = () => drawGoldFoil();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [drawGoldFoil]);

  const fireCelebrationConfetti = useCallback(() => {
    const colors = ["#D4AF37", "#F5E29C", "#FFF8E7", "#4A0404", "#991B1B"];
    try {
      confetti({
        particleCount: 70,
        spread: 75,
        origin: { y: 0.6 },
        colors,
      });
      window.setTimeout(() => {
        confetti({
          particleCount: 45,
          angle: 60,
          spread: 55,
          origin: { x: 0.1, y: 0.65 },
          colors,
        });
        confetti({
          particleCount: 45,
          angle: 120,
          spread: 55,
          origin: { x: 0.9, y: 0.65 },
          colors,
        });
      }, 220);
    } catch {
      // ignore confetti failures in headless environments
    }
  }, []);

  const revealCard = useCallback(() => {
    setIsRevealed((prev) => {
      if (prev) return prev;
      fireCelebrationConfetti();
      return true;
    });
  }, [fireCelebrationConfetti]);

  const checkScratchedProgress = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas || isRevealed) return;
    const ctx = canvas.getContext("2d", { willReadFrequently: true });
    if (!ctx) return;

    const { data } = ctx.getImageData(0, 0, canvas.width, canvas.height);
    let transparentCount = 0;
    let totalSamples = 0;

    // Sample every 8th pixel (stride 32 in RGBA buffer) for 60fps performance
    for (let i = 3; i < data.length; i += 32) {
      totalSamples += 1;
      if (data[i] < 128) {
        transparentCount += 1;
      }
    }

    if (totalSamples === 0) return;
    const ratio = transparentCount / totalSamples;
    setScratchPercent(Math.min(100, Math.round(ratio * 100)));

    if (ratio >= 0.45) {
      revealCard();
    }
  }, [isRevealed, revealCard]);

  const scratchAtPoint = useCallback(
    (clientX, clientY) => {
      const canvas = canvasRef.current;
      if (!canvas || isRevealed) return;
      const ctx = canvas.getContext("2d", { willReadFrequently: true });
      if (!ctx) return;

      const rect = canvas.getBoundingClientRect();
      const x = clientX - rect.left;
      const y = clientY - rect.top;

      ctx.globalCompositeOperation = "destination-out";
      ctx.lineCap = "round";
      ctx.lineJoin = "round";
      ctx.lineWidth = 42;

      ctx.beginPath();
      if (lastPointRef.current) {
        ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
      } else {
        ctx.moveTo(x - 0.5, y - 0.5);
      }
      ctx.lineTo(x, y);
      ctx.stroke();

      lastPointRef.current = { x, y };
      strokeTickRef.current += 1;

      if (strokeTickRef.current % 6 === 0) {
        checkScratchedProgress();
      }
    },
    [checkScratchedProgress, isRevealed]
  );

  // Touch Handlers
  const handleTouchStart = (e) => {
    if (isRevealed || !e.touches[0]) return;
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAtPoint(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleTouchMove = (e) => {
    if (isRevealed || !e.touches[0]) return;
    isDrawingRef.current = true;
    scratchAtPoint(e.touches[0].clientX, e.touches[0].clientY);
  };

  const handleTouchEnd = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchedProgress();
  };

  // Mouse Handlers
  const handleMouseDown = (e) => {
    if (isRevealed) return;
    isDrawingRef.current = true;
    lastPointRef.current = null;
    scratchAtPoint(e.clientX, e.clientY);
  };

  const handleMouseMove = (e) => {
    if (isRevealed || !isDrawingRef.current) return;
    scratchAtPoint(e.clientX, e.clientY);
  };

  const handleMouseUp = () => {
    if (!isDrawingRef.current) return;
    isDrawingRef.current = false;
    lastPointRef.current = null;
    checkScratchedProgress();
  };

  const { weddingDate } = weddingData;

  return (
    <section id="scratch-date" className="px-4 md:px-6 py-6 md:py-8">
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.65 }}
        className="transform-gpu royal-card relative rounded-3xl p-5 md:p-8 text-center overflow-hidden max-w-2xl mx-auto"
      >
        <CornerFlourishes />

        <div className="inline-flex items-center gap-1.5 text-[11px] font-display uppercase tracking-[0.26em] text-royal-gold">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Save The Date</span>
        </div>

        <h2 className="font-display text-xl sm:text-2xl text-royal-ivory mt-1">
          Auspicious Wedding Date
        </h2>

        <p className="text-xs text-royal-cream/70 mt-1">
          {isRevealed
            ? "May Lord Ganesha bless this sacred union forever"
            : "Rub across the golden foil to reveal the Shubh Muhurat"}
        </p>

        <GoldDivider className="my-3" />

        {/* Scratch Surface + Revealed Date Container */}
        <div
          ref={containerRef}
          className="relative mx-auto w-full min-h-[215px] rounded-2xl border-2 border-royal-gold/70 bg-gradient-to-b from-[#3E0303] to-[#230101] flex flex-col items-center justify-center px-4 py-5 overflow-hidden shadow-inner select-none"
        >
          {/* Underlying Revealed Wedding Date Content */}
          <div className="space-y-2 z-0">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-royal-gold/15 border border-royal-gold/40 text-[11px] font-display tracking-widest text-royal-goldLight">
              <Calendar className="w-3.5 h-3.5" />
              SHUBH VIVAH
            </span>

            <p className="font-display text-xl sm:text-2xl font-bold text-gold-gradient leading-snug pt-1">
              {weddingDate.displayDate}
            </p>

            <p className="font-hindi text-xs text-royal-goldLight/85">
              {weddingDate.hindiDate}
            </p>

            <div className="flex flex-col items-center gap-1 pt-1 text-xs text-royal-ivory/90">
              <span className="inline-flex items-center gap-1.5 font-medium">
                <Clock className="w-3.5 h-3.5 text-royal-gold" />
                Muhurat: {weddingDate.muhuratTime}
              </span>
              <span className="text-[11px] text-royal-cream/70">
                Vedic Phere: {weddingDate.phereTime}
              </span>
            </div>
          </div>

          {/* Golden Foil Canvas Overlay */}
          {!isRevealed && (
            <canvas
              ref={canvasRef}
              style={{ touchAction: "none" }}
              onTouchStart={handleTouchStart}
              onTouchMove={handleTouchMove}
              onTouchEnd={handleTouchEnd}
              onMouseDown={handleMouseDown}
              onMouseMove={handleMouseMove}
              onMouseUp={handleMouseUp}
              onMouseLeave={handleMouseUp}
              aria-label="Scratch golden foil to reveal wedding date"
              className="absolute inset-0 w-full h-full z-10 cursor-grab active:cursor-grabbing rounded-xl"
            />
          )}
        </div>

        {/* Scratch Progress Hint or Post-Reveal Countdown & Calendar Actions */}
        {!isRevealed ? (
          <div className="mt-3 flex items-center justify-between text-[11px] text-royal-cream/65 px-1">
            <span>Scratched: {scratchPercent}% (45% auto-reveals)</span>
            <button
              type="button"
              onClick={revealCard}
              className="underline decoration-royal-gold/50 text-royal-goldLight hover:text-royal-gold transition-colors"
            >
              Tap to reveal
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="transform-gpu mt-5 space-y-4"
          >
            {/* Live Countdown Timer */}
            <div>
              <p className="font-display text-[11px] uppercase tracking-[0.25em] text-royal-goldLight/85 mb-2.5">
                {timeLeft.isPast
                  ? "The Auspicious Celebration Has Begun!"
                  : "Counting Down to The Sacred Vows"}
              </p>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { label: "Days", value: timeLeft.days },
                  { label: "Hours", value: timeLeft.hours },
                  { label: "Mins", value: timeLeft.minutes },
                  { label: "Secs", value: timeLeft.seconds },
                ].map((unit) => (
                  <div
                    key={unit.label}
                    className="rounded-xl border border-royal-gold/40 bg-royal-deep/85 py-2.5 px-1 shadow-inner"
                  >
                    <div className="font-display text-lg sm:text-xl font-bold text-royal-goldLight tabular-nums">
                      {String(unit.value).padStart(2, "0")}
                    </div>
                    <div className="text-[10px] uppercase tracking-wider text-royal-cream/65 mt-0.5">
                      {unit.label}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Save to Calendar Actions */}
            <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
              <a
                href={buildGoogleCalendarUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F5E29C] to-[#D4AF37] text-[#3A0303] font-semibold text-xs py-3 px-4 shadow-gold hover:brightness-105 active:scale-[0.98] transition-all"
              >
                <CalendarPlus className="w-4 h-4" />
                <span>Save to Calendar</span>
              </a>
              <button
                type="button"
                onClick={downloadIcsFile}
                className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-royal-gold/55 bg-royal-deep/80 text-royal-goldLight font-medium text-xs py-3 px-4 hover:bg-royal-maroon/80 active:scale-[0.98] transition-all"
              >
                <Download className="w-3.5 h-3.5" />
                <span>.ICS</span>
              </button>
            </div>
          </motion.div>
        )}
      </motion.div>
    </section>
  );
}

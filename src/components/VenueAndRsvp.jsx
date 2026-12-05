import React, { useState } from "react";
import { motion } from "framer-motion";
import confetti from "canvas-confetti";
import {
  CheckCircle2,
  ExternalLink,
  MapPin,
  MessageCircleHeart,
  Phone,
  Send,
  Share2,
} from "lucide-react";
import { weddingData } from "../data/weddingData";
import { CornerFlourishes, GoldDivider } from "./MandalaOrnament";

const GUEST_OPTIONS = ["1", "2", "3", "4", "5+"];
const EVENT_OPTIONS = [
  "All Ceremonies",
  "Haldi & Mehendi",
  "Sangeet & Ring Ceremony",
  "Baraat & Shubh Vivah",
  "Reception (Pritibhoj)",
];

/**
 * Venue Map Card, Mobile-first RSVP Form, and WhatsApp Share Section.
 */
export default function VenueAndRsvp() {
  const { venue, share, couple } = weddingData;

  const [name, setName] = useState("");
  const [guests, setGuests] = useState("2");
  const [attendingEvent, setAttendingEvent] = useState("All Ceremonies");
  const [wishes, setWishes] = useState("");
  const [submittedRsvp, setSubmittedRsvp] = useState(null);
  const [errorMsg, setErrorMsg] = useState("");

  const handleShareWhatsApp = () => {
    const inviteUrl = typeof window !== "undefined" ? window.location.href : "";
    const message = `${share.whatsappIntro}\n${inviteUrl}`;
    const whatsappHref = `https://wa.me/?text=${encodeURIComponent(message)}`;
    window.open(whatsappHref, "_blank", "noopener,noreferrer");
  };

  const handleRsvpSubmit = (e) => {
    e.preventDefault();
    const trimmedName = name.trim();
    if (!trimmedName) {
      setErrorMsg("Please enter your good name to confirm your RSVP.");
      return;
    }

    setErrorMsg("");
    const record = {
      name: trimmedName,
      guests,
      attendingEvent,
      wishes: wishes.trim(),
      timestamp: new Date().toISOString(),
    };

    setSubmittedRsvp(record);

    try {
      const existing = JSON.parse(localStorage.getItem("wedding_rsvps") || "[]");
      localStorage.setItem("wedding_rsvps", JSON.stringify([record, ...existing]));
    } catch {
      // ignore storage quota / privacy mode errors
    }

    try {
      confetti({
        particleCount: 45,
        spread: 65,
        origin: { y: 0.75 },
        colors: ["#D4AF37", "#F5E29C", "#FFF8E7", "#6E0B14"],
      });
    } catch {
      // ignore confetti errors
    }
  };

  const handleSendRsvpViaWhatsApp = () => {
    if (!submittedRsvp) return;
    const rawPhone = venue.contacts[0]?.phone.replace(/[^0-9]/g, "") || "";
    const msg = [
      `Namaste! Wedding RSVP for ${couple.groom.firstName} & ${couple.bride.firstName}:`,
      `Name: ${submittedRsvp.name}`,
      `Guests: ${submittedRsvp.guests}`,
      `Attending: ${submittedRsvp.attendingEvent}`,
      submittedRsvp.wishes ? `Blessings: ${submittedRsvp.wishes}` : null,
    ]
      .filter(Boolean)
      .join("\n");

    const url = rawPhone
      ? `https://wa.me/${rawPhone}?text=${encodeURIComponent(msg)}`
      : `https://wa.me/?text=${encodeURIComponent(msg)}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <section id="venue-rsvp" className="px-4 md:px-6 py-6 md:py-10 pb-24 md:pb-16 space-y-6">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Venue Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="transform-gpu royal-card relative rounded-3xl p-5 md:p-6 text-center"
        >
        <CornerFlourishes />

        <p className="font-display text-[11px] uppercase tracking-[0.26em] text-royal-gold">
          Shubh Sthal
        </p>
        <h2 className="font-display text-2xl text-royal-ivory mt-1">
          Wedding Venue
        </h2>
        <GoldDivider className="my-3" />

        <div className="space-y-2">
          <div className="inline-flex items-center justify-center w-11 h-11 rounded-full bg-royal-gold/15 border border-royal-gold/45 text-royal-goldLight mb-1">
            <MapPin className="w-5 h-5" />
          </div>
          <h3 className="font-display text-lg font-bold text-royal-goldLight">
            {venue.name}
          </h3>
          <p className="text-xs sm:text-sm text-royal-ivory/90 leading-relaxed">
            {venue.addressLine1}
            <br />
            {venue.addressLine2}
          </p>
          <p className="text-[11px] text-royal-cream/65">{venue.landmark}</p>
        </div>

        <a
          href={venue.googleMapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F5E29C] to-[#D4AF37] text-[#3A0303] font-semibold text-sm py-3 px-4 shadow-gold hover:brightness-105 active:scale-[0.98] transition-all"
        >
          <MapPin className="w-4 h-4" />
          <span>Open in Google Maps</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        {/* Contact Numbers */}
        <div className="mt-5 pt-4 border-t border-royal-gold/25">
          <p className="font-display text-[11px] uppercase tracking-[0.2em] text-royal-goldLight/85 mb-2.5">
            RSVP &amp; Assistance Contacts
          </p>
          <div className="space-y-2">
            {venue.contacts.map((contact) => (
              <a
                key={contact.phone}
                href={`tel:${contact.phone.replace(/\s+/g, "")}`}
                className="flex items-center justify-between rounded-xl bg-royal-deep/80 border border-royal-gold/30 px-3.5 py-2.5 text-left hover:border-royal-gold/65 transition-colors"
              >
                <div>
                  <p className="text-xs font-semibold text-royal-ivory">
                    {contact.name}
                  </p>
                  <p className="text-[10px] text-royal-cream/65">{contact.relation}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-medium text-royal-goldLight">
                  <Phone className="w-3.5 h-3.5 text-royal-gold" />
                  {contact.phone}
                </span>
              </a>
            ))}
          </div>
        </div>
      </motion.div>

        {/* Quick Mobile & Desktop RSVP Card */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
          className="transform-gpu royal-card relative rounded-3xl p-5 md:p-6"
        >
        <CornerFlourishes />

        <div className="text-center">
          <p className="font-display text-[11px] uppercase tracking-[0.26em] text-royal-gold">
            Kindly Respond
          </p>
          <h2 className="font-display text-2xl text-royal-ivory mt-1">
            Blessings &amp; RSVP
          </h2>
          <p className="text-xs text-royal-cream/70 mt-1">
            Confirm your presence so we can welcome you warmly
          </p>
          <GoldDivider className="my-3" />
        </div>

        {submittedRsvp ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            className="transform-gpu rounded-2xl border border-royal-gold/55 bg-royal-deep/85 p-5 text-center space-y-3"
          >
            <CheckCircle2 className="w-11 h-11 text-royal-goldLight mx-auto" />
            <h3 className="font-display text-lg text-royal-ivory">
              Dhanyavaad, {submittedRsvp.name}!
            </h3>
            <p className="text-xs text-royal-cream/85 leading-relaxed">
              Your RSVP for{" "}
              <span className="text-royal-goldLight font-semibold">
                {submittedRsvp.guests}{" "}
                {submittedRsvp.guests === "1" ? "Guest" : "Guests"}
              </span>{" "}
              ({submittedRsvp.attendingEvent}) has been noted with gratitude.
            </p>
            {submittedRsvp.wishes && (
              <p className="font-serif italic text-xs text-royal-goldLight/90 bg-royal-maroon/50 rounded-xl p-3 border border-royal-gold/25">
                &ldquo;{submittedRsvp.wishes}&rdquo;
              </p>
            )}

            <div className="flex flex-col gap-2 pt-1">
              <button
                type="button"
                onClick={handleSendRsvpViaWhatsApp}
                className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs py-2.5 px-4 transition-colors"
              >
                <MessageCircleHeart className="w-4 h-4" />
                <span>Send RSVP Directly on WhatsApp</span>
              </button>
              <button
                type="button"
                onClick={() => setSubmittedRsvp(null)}
                className="text-xs text-royal-goldLight/80 underline decoration-royal-gold/40 py-1"
              >
                Edit RSVP details
              </button>
            </div>
          </motion.div>
        ) : (
          <form onSubmit={handleRsvpSubmit} className="space-y-4">
            {/* Name */}
            <div>
              <label
                htmlFor="rsvp-name"
                className="block text-xs font-medium text-royal-goldLight mb-1.5"
              >
                Your Name / Family Name *
              </label>
              <input
                id="rsvp-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Shri Vikram & Family"
                className="w-full rounded-xl bg-royal-deep/90 border border-royal-gold/40 px-3.5 py-2.5 text-sm text-royal-ivory placeholder:text-royal-cream/35 focus:outline-none focus:border-royal-goldLight"
              />
            </div>

            {/* Guests Count */}
            <div>
              <span className="block text-xs font-medium text-royal-goldLight mb-1.5">
                Number of Guests
              </span>
              <div className="grid grid-cols-5 gap-2">
                {GUEST_OPTIONS.map((count) => {
                  const selected = guests === count;
                  return (
                    <button
                      key={count}
                      type="button"
                      onClick={() => setGuests(count)}
                      className={`rounded-xl py-2 text-xs font-semibold border transition-all ${
                        selected
                          ? "bg-royal-gold text-[#3A0303] border-royal-goldLight shadow-gold"
                          : "bg-royal-deep/85 text-royal-ivory border-royal-gold/35 hover:border-royal-gold/65"
                      }`}
                    >
                      {count}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Attending Event */}
            <div>
              <label
                htmlFor="rsvp-event"
                className="block text-xs font-medium text-royal-goldLight mb-1.5"
              >
                Attending Ceremony
              </label>
              <select
                id="rsvp-event"
                value={attendingEvent}
                onChange={(e) => setAttendingEvent(e.target.value)}
                className="w-full rounded-xl bg-royal-deep/90 border border-royal-gold/40 px-3.5 py-2.5 text-sm text-royal-ivory focus:outline-none focus:border-royal-goldLight"
              >
                {EVENT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt} className="bg-[#2B0202] text-royal-ivory">
                    {opt}
                  </option>
                ))}
              </select>
            </div>

            {/* Wishes */}
            <div>
              <label
                htmlFor="rsvp-wishes"
                className="block text-xs font-medium text-royal-goldLight mb-1.5"
              >
                Blessings &amp; Wishes for the Couple
              </label>
              <textarea
                id="rsvp-wishes"
                rows={3}
                value={wishes}
                onChange={(e) => setWishes(e.target.value)}
                placeholder="Write a warm blessing for Aarav & Ananya..."
                className="w-full rounded-xl bg-royal-deep/90 border border-royal-gold/40 px-3.5 py-2.5 text-sm text-royal-ivory placeholder:text-royal-cream/35 focus:outline-none focus:border-royal-goldLight resize-none"
              />
            </div>

            {errorMsg && (
              <p className="text-xs text-rose-300 font-medium">{errorMsg}</p>
            )}

            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#F5E29C] to-[#D4AF37] text-[#3A0303] font-bold text-sm py-3 px-4 shadow-gold hover:brightness-105 active:scale-[0.98] transition-all"
            >
              <Send className="w-4 h-4" />
              <span>Confirm RSVP</span>
            </button>
          </form>
        )}
        </motion.div>
      </div>

      {/* Share Invitation on WhatsApp */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.5 }}
        className="transform-gpu text-center space-y-3 pt-1 max-w-md mx-auto"
      >
        <button
          type="button"
          onClick={handleShareWhatsApp}
          className="w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-700 to-emerald-600 border border-emerald-400/40 text-white font-semibold text-sm py-3.5 px-5 shadow-lg hover:brightness-110 active:scale-[0.98] transition-all"
        >
          <Share2 className="w-4 h-4" />
          <span>Share Invitation on WhatsApp</span>
        </button>

        <p className="font-serif italic text-xs text-royal-goldLight/75">
          We look forward to celebrating this joyous milestone with you!
        </p>
        <p className="font-hindi text-xs text-royal-gold/65">
          || शुभम भवतु ||
        </p>
      </motion.div>
    </section>
  );
}

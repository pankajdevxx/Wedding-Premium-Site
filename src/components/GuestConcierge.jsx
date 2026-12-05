import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, ChevronDown, Compass, Copy, Link2, Share2 } from "lucide-react";
import { weddingData } from "../data/weddingData";
import { CornerFlourishes, GoldDivider } from "./MandalaOrnament";

/**
 * Interactive Guest Concierge (Travel, Stay, Weather, Jain/Satvik Dining)
 * + Personalized Guest Link Builder (?guest=Name) for Family & Friends.
 */
export default function GuestConcierge({ onApplyGuestName }) {
  const [openId, setOpenId] = useState(weddingData.guestGuide[0]?.id || "");
  const [customGuest, setCustomGuest] = useState("");
  const [copied, setCopied] = useState(false);

  const buildPersonalizedUrl = () => {
    if (typeof window === "undefined") return "";
    const url = new URL(window.location.href);
    const trimmed = customGuest.trim();
    if (trimmed) {
      url.searchParams.set("guest", trimmed);
    } else {
      url.searchParams.delete("guest");
    }
    return url.toString();
  };

  const handleCopyPersonalLink = async () => {
    const personalizedUrl = buildPersonalizedUrl();
    if (customGuest.trim() && onApplyGuestName) {
      onApplyGuestName(customGuest.trim());
    }
    try {
      await navigator.clipboard.writeText(personalizedUrl);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      // fallback if clipboard is unavailable
      setCopied(false);
    }
  };

  const handleWhatsAppPersonalInvite = () => {
    const trimmed = customGuest.trim();
    const personalizedUrl = buildPersonalizedUrl();
    const greeting = trimmed ? `Dear *${trimmed}*,\n\n` : "";
    const message = `${greeting}${weddingData.share.whatsappIntro}\n${personalizedUrl}`;
    window.open(
      `https://wa.me/?text=${encodeURIComponent(message)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <section id="concierge" className="px-4 md:px-6 py-6 md:py-10">
      <div className="text-center mb-5 md:mb-7">
        <p className="font-display text-[11px] md:text-xs uppercase tracking-[0.28em] text-royal-gold">
          Atithi Devo Bhava
        </p>
        <h2 className="font-display text-2xl md:text-3xl text-royal-ivory mt-1">
          Guest Guide &amp; Personal Invite
        </h2>
        <p className="text-xs md:text-sm text-royal-cream/70 mt-1">
          Travel details, hospitality guide, and personalized guest invitation links
        </p>
        <GoldDivider className="my-3" />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-start">
        {/* Accordion Concierge Cards */}
        <div className="royal-card relative rounded-3xl p-5 md:p-6 space-y-3">
          <CornerFlourishes />
          <div className="flex items-center gap-2 mb-1">
            <Compass className="w-4 h-4 text-royal-gold" />
            <h3 className="font-display text-lg text-royal-ivory">
              Travel &amp; Hospitality Concierge
            </h3>
          </div>

          {weddingData.guestGuide.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className="rounded-2xl border border-royal-gold/30 bg-royal-deep/80 overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenId(isOpen ? "" : item.id)}
                  className="w-full px-4 py-3 flex items-center justify-between gap-3 text-left"
                >
                  <div>
                    <p className="font-display text-sm font-semibold text-royal-goldLight">
                      {item.title}
                    </p>
                    <p className="text-[11px] text-royal-cream/70 mt-0.5">
                      {item.summary}
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-royal-gold shrink-0 transition-transform duration-300 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25 }}
                      className="overflow-hidden"
                    >
                      <p className="px-4 pb-3.5 pt-0.5 text-xs text-royal-ivory/90 leading-relaxed border-t border-royal-gold/15">
                        {item.details}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>

        {/* Personalized Guest Invite Link Generator */}
        <div className="royal-card relative rounded-3xl p-5 md:p-6 space-y-4">
          <CornerFlourishes />
          <div className="flex items-center gap-2">
            <Link2 className="w-4 h-4 text-royal-gold" />
            <h3 className="font-display text-lg text-royal-ivory">
              Create Personalized Invite Link
            </h3>
          </div>
          <p className="text-xs text-royal-cream/75 leading-relaxed">
            Enter a guest or family name to customize the greeting banner on the
            invitation card before sharing on WhatsApp.
          </p>

          <div>
            <label
              htmlFor="custom-guest-name"
              className="block text-xs font-medium text-royal-goldLight mb-1.5"
            >
              Guest / Family Name
            </label>
            <input
              id="custom-guest-name"
              type="text"
              value={customGuest}
              onChange={(e) => setCustomGuest(e.target.value)}
              placeholder="e.g., Shri Gupta & Family"
              className="w-full rounded-xl bg-royal-deep/90 border border-royal-gold/40 px-3.5 py-2.5 text-sm text-royal-ivory placeholder:text-royal-cream/35 focus:outline-none focus:border-royal-goldLight"
            />
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={handleCopyPersonalLink}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl border border-royal-gold/55 bg-royal-deep/85 text-royal-goldLight font-semibold text-xs py-3 px-4 hover:bg-royal-maroon/80 active:scale-[0.98] transition-all"
            >
              {copied ? (
                <>
                  <Check className="w-4 h-4 text-emerald-400" />
                  <span>Link Copied &amp; Previewed!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4" />
                  <span>Preview &amp; Copy Link</span>
                </>
              )}
            </button>

            <button
              type="button"
              onClick={handleWhatsAppPersonalInvite}
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-semibold text-xs py-3 px-4 active:scale-[0.98] transition-all"
            >
              <Share2 className="w-4 h-4" />
              <span>Send Personal WhatsApp</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
